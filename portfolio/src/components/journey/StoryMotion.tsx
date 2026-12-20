"use client";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useMotionValue } from "framer-motion";

export function StoryMotion() {
  const marker = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 230, damping: 35, mass: 0.5 });
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const mx = useSpring(x, { stiffness: 55, damping: 12 }),
    my = useSpring(y, { stiffness: 55, damping: 12 });
  useEffect(() => {
    const section = marker.current?.parentElement;
    if (!section) return;
    const avatar = document.querySelector<HTMLElement>(".avatar img");
    const hero = document.querySelector<HTMLElement>(".hero");
    const query = matchMedia("(prefers-reduced-motion: reduce), (max-height: 550px)");
    function point(event: PointerEvent) {
      if (query.matches || event.pointerType !== "mouse") return;
      x.set((event.clientX / innerWidth - 0.5) * 19);
      y.set((event.clientY / innerHeight - 0.5) * 10);
    }
    function reset() {
      x.set(0);
      y.set(0);
    }
    hero?.addEventListener("pointermove", point);
    hero?.addEventListener("pointerleave", reset);
    function shift() {
      if (avatar) avatar.style.translate = query.matches ? "" : mx.get() + "px " + my.get() + "px";
    }
    const offX = mx.on("change", shift),
      offY = my.on("change", shift);
    let cancel = () => {};
    function setup() {
      cancel();
      reset();
      shift();
      let disposed = false;
      let cleanup = () => {};
      cancel = () => {
        disposed = true;
        cleanup();
      };
      if (!query.matches)
        import("./scroll")
          .then(({ startScroll }) => {
            if (!disposed) cleanup = startScroll(section!);
          })
          .catch(() => {
            /* The page also works with native scrolling. */
          });
    }
    setup();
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
    query.addEventListener("change", setup);
    return () => {
      cancelLanding();
      cancel();
      query.removeEventListener("change", setup);
      offX();
      offY();
      hero?.removeEventListener("pointermove", point);
      hero?.removeEventListener("pointerleave", reset);
      if (avatar) avatar.style.translate = "";
    };
  }, [x, y, mx, my]);
  return (
    <motion.div
      ref={marker}
      aria-hidden="true"
      className="reading-line"
      style={{ scaleX: reduced ? scrollYProgress : progress }}
    />
  );
}
