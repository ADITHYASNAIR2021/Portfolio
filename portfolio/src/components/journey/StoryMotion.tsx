"use client";
import { useEffect, useRef } from "react";

const intents = ["wheel", "touchstart", "keydown", "pointerdown", "scroll"] as const;

export function StoryMotion() {
  const marker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = marker.current?.parentElement;
    if (!section) return;
    const avatar = document.querySelector<HTMLElement>(".avatar img");
    const hero = document.querySelector<HTMLElement>(".hero");
    const still = matchMedia("(prefers-reduced-motion: reduce), (max-height: 550px)");
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    let unmounted = false;

    // The layout is pure CSS, so the scroll code can wait for a first gesture or an idle moment.
    let cancel = () => {};
    function setup() {
      cancel();
      if (still.matches) return;
      let disposed = false;
      let cleanup = () => {};
      let idle = 0;
      const start = () => {
        disarm();
        import("./scroll")
          .then(({ startScroll }) => {
            if (!disposed) cleanup = startScroll(section!);
          })
          .catch(() => {
            // Drop to the static chapters. Native scrolling still works.
            delete section!.dataset.step;
          });
      };
      const wait = () => {
        idle = window.requestIdleCallback
          ? window.requestIdleCallback(start, { timeout: 2500 })
          : window.setTimeout(start, 600);
      };
      function disarm() {
        for (const type of intents) window.removeEventListener(type, start);
        window.removeEventListener("load", wait);
        if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
        else clearTimeout(idle);
      }
      for (const type of intents) window.addEventListener(type, start, { passive: true });
      if (document.readyState === "complete") wait();
      else window.addEventListener("load", wait, { once: true });
      cancel = () => {
        disposed = true;
        disarm();
        cleanup();
      };
    }
    setup();
    still.addEventListener("change", setup);

    // Only a mouse can lean the portrait, so touch devices never download the springs.
    let relax = () => {};
    function lean() {
      if (still.matches || !mouse.matches || !hero || !avatar) return;
      hero.removeEventListener("pointermove", lean);
      import("framer-motion/dom")
        .then(({ motionValue, springValue }) => {
          if (unmounted) return;
          const x = motionValue(0),
            y = motionValue(0);
          const spring = { stiffness: 55, damping: 12 };
          const sx = springValue(x, spring),
            sy = springValue(y, spring);
          const shift = () => {
            avatar.style.translate = sx.get() + "px " + sy.get() + "px";
          };
          const off = [sx.on("change", shift), sy.on("change", shift)];
          const point = (event: PointerEvent) => {
            const rest = still.matches || event.pointerType !== "mouse";
            x.set(rest ? 0 : (event.clientX / innerWidth - 0.5) * 19);
            y.set(rest ? 0 : (event.clientY / innerHeight - 0.5) * 10);
          };
          const reset = () => {
            x.set(0);
            y.set(0);
          };
          hero.addEventListener("pointermove", point);
          hero.addEventListener("pointerleave", reset);
          relax = () => {
            off.forEach((stop) => stop());
            sx.destroy();
            sy.destroy();
            hero.removeEventListener("pointermove", point);
            hero.removeEventListener("pointerleave", reset);
            avatar.style.translate = "";
          };
        })
        .catch(() => {
          /* The portrait simply stays still. */
        });
    }
    hero?.addEventListener("pointermove", lean);

    // Hash navigation can run before the mobile layout and local fonts settle.
    // Align once on arrival and leave manual scrolling and history restores alone.
    const hash = location.hash;
    const target = document.getElementById(hash.slice(1));
    const restoring = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;
    let frame = 0;
    let interrupted = false;
    function cancelLanding() {
      interrupted = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", cancelLanding);
      window.removeEventListener("touchstart", cancelLanding);
      window.removeEventListener("keydown", cancelLanding);
      window.removeEventListener("pointerdown", cancelLanding);
    }
    if (target && restoring?.type !== "back_forward") {
      window.addEventListener("wheel", cancelLanding, { passive: true });
      window.addEventListener("touchstart", cancelLanding, { passive: true });
      window.addEventListener("keydown", cancelLanding);
      window.addEventListener("pointerdown", cancelLanding);
      void document.fonts.ready.then(() => {
        if (interrupted) return;
        frame = requestAnimationFrame(() => {
          if (location.hash === hash) target.scrollIntoView({ behavior: "instant" });
          cancelLanding();
        });
      });
    }
    return () => {
      unmounted = true;
      cancelLanding();
      cancel();
      relax();
      still.removeEventListener("change", setup);
      hero?.removeEventListener("pointermove", lean);
    };
  }, []);
  return <div ref={marker} aria-hidden="true" className="reading-line" />;
}
