"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Arrow, Brand } from "./Icons";

const links = [
  ["My story", "journey"],
  ["Work", "work"],
  ["Research", "research"],
  ["About", "about"],
  ["Community", "community"],
  ["Blog", "journal"],
];

export function Navigation({ home = false }: { home?: boolean }) {
  const path = usePathname();
  const [active, setActive] = useState("");
  const [raised, setRaised] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!home) return;
    const sections = Array.from(document.querySelectorAll("main > section[id], footer"));
    let frame = 0;
    function update() {
      frame = 0;
      setRaised(window.scrollY > 16);
      const current = sections
        .filter((section) => section && section.getBoundingClientRect().top <= 135)
        .pop();
      setActive(current?.id ?? "");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [home]);
  useEffect(() => {
    const media = matchMedia("(min-width: 901px)");
    const close = () => {
      if (media.matches) dialog.current?.close();
    };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);
  const selected = home
    ? active
    : path.startsWith("/blog")
      ? "journal"
      : path.startsWith("/work/")
        ? "work"
        : "";
  const items = links.map(([label, id]) => (
    <a
      key={id}
      href={id === "journal" ? "/blog" : (home ? "#" : "/#") + id}
      aria-current={id === selected ? "location" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {label}
    </a>
  ));
  const contact = (
    <a
      className="button contact-button"
      href={home ? "#contact" : "/#contact"}
      onClick={() => dialog.current?.close()}
    >
      Get in touch <Arrow />
    </a>
  );
  return (
    <header className={"site-header" + (home ? " over-sky" : "") + (raised ? " raised" : "")}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap nav-bar">
        <Brand />
        <nav aria-label="Main">{items}</nav>
        <div className="nav-actions">
          <a href="/creative" className="creative-link">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="7.6" />
              <ellipse cx="12" cy="12" rx="12" ry="3.6" transform="rotate(-34 12 12)" />
            </svg>
            Orbit
          </a>
          {contact}
        </div>
        <button
          type="button"
          className="menu"
          onClick={() => dialog.current?.showModal()}
          aria-label="Open navigation"
          aria-haspopup="dialog"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M2 8h20M2 16h20" />
          </svg>
        </button>
      </div>
      <dialog ref={dialog} data-lenis-prevent="" aria-label="Navigation">
        <div className="wrap">
          <div className="menu-top">
            <span className="signature">Adithya</span>
            <button
              className="menu"
              type="button"
              aria-label="Close navigation"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <nav aria-label="Mobile">
            {items}
            {contact}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
