import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function startScroll(section: HTMLElement) {
  const canvas = section.querySelector<HTMLCanvasElement>("canvas")!;
  const stops = Array.from(section.querySelectorAll<HTMLAnchorElement>(".stops a"));
  const chapters = Array.from(section.querySelectorAll<HTMLElement>(".chapter"));
  let renderer: ReturnType<typeof import("./renderer").createRenderer> | undefined;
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
  const tick = (time: number) => smoother.raf(time * 1000);
  smoother.on("scroll", ScrollTrigger.update);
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
      event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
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
  // The static layout is taller on phones. Keep direct hash links aligned
  // when switching over to the interactive stage.
  const initial = document.getElementById(location.hash.slice(1));
  if (
    initial &&
    initial.getBoundingClientRect().bottom > 0 &&
    initial.getBoundingClientRect().top < window.innerHeight &&
    window.scrollY > 0
  ) {
    smoother.scrollTo(initial, { immediate: true });
  }
  const lazy = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      lazy.disconnect();
      const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
      if (!gl) return;
      import("./renderer")
        .then(({ createRenderer }) => {
          if (disposed) return;
          renderer = createRenderer(canvas, gl);
          renderer.draw(progress);
        })
        .catch(() => {
          delete canvas.dataset.ready;
        });
    },
    { rootMargin: "450px" },
  );
  lazy.observe(section);
  const context = gsap.context(() => {
    const travel = { value: 0 };
    gsap.from(".model", {
      y: 42,
      rotation: -5,
      scale: 0.82,
      ease: "power1.out",
      scrollTrigger: { trigger: section, start: "top bottom", end: "top 31%", scrub: 0.25 },
    });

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
      },
    });
    gsap
      .timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.4 } })
      .to(".sky", { scale: 1.13, transformOrigin: "35% 83%", ease: "none" }, 0)
      .to(".avatar", { yPercent: 14, xPercent: 7, scale: 1.11, ease: "none" }, 0)
      .to(".birds", { xPercent: 96, yPercent: -85, ease: "none" }, 0)
      .to(".intro", { yPercent: -9, ease: "none" }, 0);
    for (const chapter of chapters) {
      gsap.fromTo(
        chapter.querySelector("div"),
        { y: 30 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: chapter,
            start: "top 96%",
            end: "top 57%",
            scrub: 0.25,
          },
        },
      );
    }
    gsap.from(".project", {
      y: 45,
      rotateX: -12,
      transformPerspective: 1000,
      opacity: 0.78,
      stagger: 0.12,
      duration: 0.88,
      ease: "power3.out",
      scrollTrigger: { trigger: ".project-grid", start: "top 92%", once: true },
      clearProps: "transform,opacity",
    });
    gsap.from(".work h2 path", {
      strokeDasharray: 350,
      strokeDashoffset: 350,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: { trigger: ".work h2", start: "top 85%", once: true },
    });
    gsap.from(".parameter-chart i", {
      scaleX: 0,
      transformOrigin: "left",
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.16,
      scrollTrigger: { trigger: ".parameter-chart", start: "top 89%", once: true },
    });
    gsap.fromTo(
      ".portrait",
      { rotation: 6 },
      {
        rotation: -3,
        ease: "none",
        scrollTrigger: { trigger: "#about", start: "top bottom", end: "top 20%", scrub: 0.35 },
      },
    );
    for (const el of document.querySelectorAll("#community > div, .writing a, .contact-line > div")) {
      gsap.from(el, {
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
        clearProps: "transform",
      });
    }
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
    renderer?.dispose();
    context.revert();
    gsap.ticker.remove(tick);
    smoother.destroy();
    delete section.dataset.step;
    stops.forEach((a) => a.removeAttribute("aria-current"));
  };
}
