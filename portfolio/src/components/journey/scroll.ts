import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function startScroll(section: HTMLElement) {
  const canvas = section.querySelector<HTMLCanvasElement>("canvas")!;
  const stops = Array.from(
    section.querySelectorAll<HTMLAnchorElement>(".stops a"),
  );
  const chapters = Array.from(
    section.querySelectorAll<HTMLElement>(".chapter"),
  );
  let renderer:
    Awaited<ReturnType<typeof import("./renderer").createRenderer>> | undefined;
  const header = document.querySelector<HTMLElement>(".site-header")!;
  let disposed = false,
    progress = 0,
    index = -1;
  const smoother = new Lenis({
    lerp: 0.115,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: false,
    stopInertiaOnNavigate: true,
    prevent: (node) => node.tagName === "DIALOG",
  });
  // One clock: Lenis moves the page, GSAP applies the scrubs, then the miniature draws.
  const tick = (time: number) => {
    smoother.raf(time * 1000);
    renderer?.tick(performance.now());
  };
  smoother.on("scroll", ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add(tick);
  const handleAnchor = (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    const a =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
        : null;
    if (!a || a.hash === "#main") return;
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== a.hash) history.pushState(null, "", a.hash);
    // A focus change can scroll the browser before Lenis sees the scroll event.
    // Use the live document position for consecutive keyboard or pointer jumps.
    const top = window.scrollY + target.getBoundingClientRect().top;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    smoother.scrollTo(Math.round(top - header.offsetHeight - margin), {
      duration: 1.1,
      easing: (t) => t * t * (3 - 2 * t),
      onComplete: () => {
        if (!a.closest(".stops")) {
          if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }
      },
    });
  };
  document.addEventListener("click", handleAnchor);
  function show(value: number) {
    progress = gsap.utils.clamp(0, 2, value);
    const nearest = Math.round(progress);
    if (nearest !== index) {
      index = nearest;
      section.dataset.step = String(index);
      stops.forEach((a, i) => {
        if (i === index) a.setAttribute("aria-current", "step");
        else a.removeAttribute("aria-current");
      });
    }
    renderer?.draw(progress);
  }
  show(0);
  // The still images cover this section until someone actually scrolls towards it.
  function load3D() {
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) return;
    import("./renderer")
      .then(({ createRenderer }) =>
        disposed ? undefined : createRenderer(canvas, gl),
      )
      .then((created) => {
        if (disposed) return created?.dispose();
        renderer = created;
        renderer?.draw(progress);
      })
      .catch(() => {
        delete canvas.dataset.ready;
      });
  }
  const lazy = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      lazy.disconnect();
      if (window.scrollY > 0) load3D();
      else
        window.addEventListener("scroll", load3D, {
          once: true,
          passive: true,
        });
    },
    { rootMargin: "450px" },
  );
  lazy.observe(section);
  const media = gsap.matchMedia();
  media.add("(min-width: 741px)", () => {
    gsap.from(".model", {
      y: 42,
      rotation: -5,
      scale: 0.82,
      ease: "power1.out",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "top 31%",
        scrub: 0.25,
      },
    });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      })
      .to(".sky", { scale: 1.13, transformOrigin: "35% 83%", ease: "none" }, 0)
      .to(
        ".avatar",
        { yPercent: 14, xPercent: 7, scale: 1.11, ease: "none" },
        0,
      )
      .to(".birds", { xPercent: 96, yPercent: -85, ease: "none" }, 0)
      .to(".intro", { yPercent: -9, ease: "none" }, 0);
    gsap.from(".print", {
      y: 70,
      ease: "none",
      scrollTrigger: {
        trigger: ".featured",
        start: "top bottom",
        end: "center 60%",
        scrub: 0.3,
      },
    });
    gsap.fromTo(
      ".portrait",
      { rotation: 6 },
      {
        rotation: -3,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top bottom",
          end: "top 20%",
          scrub: 0.35,
        },
      },
    );
  });
  const context = gsap.context(() => {
    const travel = { value: 0 };
    const start = () =>
      window.scrollY +
      chapters[0].getBoundingClientRect().top -
      parseFloat(getComputedStyle(chapters[0]).scrollMarginTop) -
      header.offsetHeight;
    gsap.to(travel, {
      value: 2,
      ease: "none",
      onUpdate: () => show(travel.value),
      scrollTrigger: {
        trigger: section,
        start,
        end: () => start() + chapters[2].offsetTop - chapters[0].offsetTop,
        scrub: 0.22,
        invalidateOnRefresh: true,
        // Scripts can start halfway down the page, where GSAP seeds the scrub without an update.
        onRefresh: (self) => show(self.progress * 2),
      },
    });
    // One-time reveals, skipped for anything the reader can already see.
    // Everything after the research chart stays still for reading.
    const below = (selector: string) =>
      document.querySelector(selector)!.getBoundingClientRect().top >
      window.innerHeight;
    if (below(".work h2"))
      gsap.from(".work h2 path", {
        strokeDasharray: 350,
        strokeDashoffset: 350,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".work h2", start: "top 85%", once: true },
      });
    if (below(".parameter-chart"))
      gsap.from(".parameter-chart i", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.16,
        scrollTrigger: {
          trigger: ".parameter-chart",
          start: "top 89%",
          once: true,
        },
      });
    // Browsers without CSS scroll timelines get the same reading line from GSAP.
    if (!CSS.supports("animation-timeline: scroll()"))
      gsap.fromTo(
        ".reading-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
        },
      );
  });
  const refresh = () => {
    smoother.resize();
    ScrollTrigger.refresh();
  };
  const resize = new ResizeObserver(refresh);
  resize.observe(document.querySelector("main")!);
  return () => {
    disposed = true;
    document.removeEventListener("click", handleAnchor);
    resize.disconnect();
    lazy.disconnect();
    window.removeEventListener("scroll", load3D);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    renderer?.dispose();
    context.revert();
    media.revert();
    smoother.destroy();
    stops.forEach((a) => a.removeAttribute("aria-current"));
  };
}
