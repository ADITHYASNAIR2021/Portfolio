"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { college, experience } from "@/content/story";
import { Arrow, Monogram } from "@/components/Icons";

type Entry = {
  external?: string;
  logo?: string;
  period?: string;
  stack?: string;
  name: string;
  category: string;
  body: string;
  shot: number;
  action: string;
  href: string;
};
type Person = {
  name: string;
  role: string;
  email: string;
  resume: string;
  linkedin: string;
  github: string;
  image: string;
};
const sections = ["launch", "archive", "profile", "contact"];
const labels = ["Home", "Work", "Profile", "Contact"];
const count = (i: number) => String(i + 1).padStart(2, "0");
function Picture({ index }: { index: number }) {
  return (
    <span
      className="orbit-photo"
      aria-hidden="true"
      style={{ backgroundPosition: (index % 3) * 50 + "% " + Math.floor(index / 3) * 50 + "%" }}
    />
  );
}
function Mark({ name }: { name: string }) {
  return (
    <Image
      className="orbit-mark"
      src={"/brands/" + name + ".webp"}
      alt=""
      width={name === "amrita" ? 128 : 44}
      height={44}
      unoptimized
    />
  );
}

function Background({ profile }: { profile: Person }) {
  const [tab, setTab] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  return (
    <div className="dossier" ref={panel}>
      <div className="pilot">
        <Image src={profile.image} width={330} height={390} alt={profile.name} />
        <div>
          <h2 id="profile-title">
            {profile.name}
            <b>.</b>
          </h2>
          <p>{profile.role} · Kottayam, Kerala</p>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Résumé <Arrow />
          </a>
        </div>
      </div>
      <div className="file">
        <div className="topics" role="group" aria-label="Profile topics">
          {["Experience", "Education", "Community"].map((topic, i) => (
            <button
              key={topic}
              aria-pressed={i === tab}
              onClick={() => {
                setTab(i);
                panel.current?.scrollTo({ top: 0 });
              }}
            >
              {topic}
            </button>
          ))}
        </div>
        <div className="records" key={tab}>
          {tab === 0 &&
            experience.map((job) => (
              <article key={job.role}>
                <Mark name={job.logo} />
                <div>
                  <small>{job.period}</small>
                  <h3>
                    {job.role} ·{" "}
                    <a href={job.url} target="_blank" rel="noreferrer">
                      {job.company} <Arrow />
                    </a>
                  </h3>
                  <p>{job.brief}</p>
                </div>
              </article>
            ))}
          {tab === 1 && (
            <>
              <article className="campus">
                <a href={college.url} target="_blank" rel="noreferrer">
                  <Mark name="amrita" />
                  <span>{college.name}</span> <Arrow />
                </a>
                <p>{college.location}</p>
                <p>{college.programme}</p>
              </article>
              {college.degrees.map((item) => (
                <article key={item.degree}>
                  <div>
                    <small>{item.period}</small>
                    <h3>{item.degree}</h3>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </>
          )}
          {tab === 2 && (
            <>
              <article>
                <div>
                  <small>Amritapuri</small>
                  <h3>Amrita ACM student chapter</h3>
                  <p>
                    I chaired a chapter of 200+ members, mentored the AI Club and joined the advisory council.
                  </p>
                </div>
              </article>
              <article>
                <div>
                  <small>Speaking</small>
                  <h3>Decoding AI</h3>
                  <p>
                    I spoke to students at Sreyas Public School about AI. In August 2026, I also spoke at the
                    LBSITW ACM-W chapter.
                  </p>
                </div>
              </article>
              <Link href="/#community">
                More community work <Arrow />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Story({ items, initial, close }: { items: Entry[]; initial: number; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(initial);
  const [under, setUnder] = useState(initial);
  const [direction, setDirection] = useState(1);
  const start = useRef<number | null>(null);
  const index = ((step % items.length) + items.length) % items.length;
  const item = items[index];
  function move(n: number) {
    if (!n) return;
    ref.current?.scrollTo({ top: 0 });
    setDirection(Math.sign(n));
    setStep((s) => s + n);
  }
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    let distance = 0,
      lastMove = -Infinity,
      previous = 0;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || node.scrollHeight > node.clientHeight + 2) return;
      e.preventDefault();
      const t = performance.now();
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (t - previous > 160 || Math.sign(delta) !== Math.sign(distance)) distance = 0;
      previous = t;
      if (t - lastMove < 850) return;
      distance += delta * (e.deltaMode === 1 ? 20 : 1);
      if (Math.abs(distance) >= 48) {
        move(Math.sign(distance));
        lastMove = t;
        distance = 0;
      }
    };
    node.addEventListener("wheel", wheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", wheel);
      node.close();
    };
  }, []);
  return (
    <dialog
      className="orbit-story"
      ref={ref}
      aria-label="Portfolio stories"
      onCancel={close}
      onPointerDown={(e) => {
        start.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (start.current !== null && Math.abs(e.clientX - start.current) > 55)
          move(e.clientX < start.current ? 1 : -1);
        start.current = null;
      }}
      onPointerCancel={() => {
        start.current = null;
      }}
      onKeyDown={(e) => {
        if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
          if (
            e.currentTarget.scrollHeight > e.currentTarget.clientHeight + 2 &&
            ["ArrowDown", "ArrowUp"].includes(e.key)
          )
            return;
          e.preventDefault();
          move(e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1);
        }
      }}
    >
      <div className="story-head">
        <span className="telemetry">
          Archive &nbsp; / &nbsp; {count(index)} — {count(items.length - 1)}
        </span>
        <button className="disk" onClick={close} aria-label="Close story">
          ×
        </button>
      </div>
      <div className="story-art underlay">
        <Picture index={items[under].shot} />
      </div>
      <div
        className="story-art"
        key={"image" + step}
        data-reverse={direction < 0}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setUnder(index);
        }}
      >
        <Picture index={item.shot} />
      </div>
      <div className="story-text" aria-live="polite" aria-atomic="true">
        <div key={step}>
          <div className="story-meta">
            {item.logo && <Mark name={item.logo} />}
            <span className="telemetry">
              {item.category}
              {item.period && <small>{item.period}</small>}
            </span>
          </div>
          <h2>{item.name}</h2>
          <p>{item.body}</p>
          {item.stack && <p className="stack">{item.stack}</p>}
          <div className="story-links">
            <a className="burn" href={item.href}>
              {item.action} <Arrow />
            </a>
            {item.external && (
              <a href={item.external} target="_blank" rel="noreferrer">
                Visit site <Arrow />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="story-controls">
        <button className="disk" aria-label="Previous story" onClick={() => move(-1)}>
          ←
        </button>
        <div className="story-rail">
          {items.map((entry, i) => (
            <button
              key={entry.name}
              onClick={() => move(i - index)}
              aria-current={i === index ? "step" : undefined}
              aria-label={entry.name}
            >
              <Picture index={entry.shot} />
            </button>
          ))}
        </div>
        <button className="disk" aria-label="Next story" onClick={() => move(1)}>
          →
        </button>
      </div>
    </dialog>
  );
}

export function Orbit({ entries, profile }: { entries: Entry[]; profile: Person }) {
  const root = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [scene, setScene] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [grid, setGrid] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const motion = useRef<ReturnType<typeof import("./flight").fly> | null>(null);
  const press = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const visible = (i: number) => scene === i;
  const still = reduced || paused;
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const shell = root.current!;
    let disposed = false;
    const stages = sections.map((id) => document.getElementById(id)!);
    const update = () => {
      const value = Math.max(
        0,
        Math.min(sections.length - 1, window.scrollY / (stages[1].offsetTop || innerHeight)),
      );
      const nearest = Math.round(value);
      if (!motion.current) {
        setScene(nearest);
        shell.style.setProperty("--travel", String(value / (sections.length - 1)));
      }
      shell.dataset.station = String(nearest);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    if (!still && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      import("./flight")
        .then(({ fly }) => {
          if (!disposed) motion.current = fly(shell, setScene);
        })
        .catch(() => {
          shell.removeAttribute("data-flight");
        });
    }
    return () => {
      disposed = true;
      motion.current?.dispose();
      motion.current = null;
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [still]);
  useEffect(() => {
    let amount = 0,
      lastWheel = 0,
      lastStep = -Infinity;
    const jump = (i: number) => {
      if (!sections[i]) return;
      document.getElementById(sections[i])?.scrollIntoView({
        behavior: still || Math.abs(i - Number(root.current?.dataset.station)) > 1 ? "instant" : "smooth",
      });
    };
    const wheel = (e: WheelEvent) => {
      if (menu.current?.open || selected !== null || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))
        return;
      if (e.target instanceof Element) {
        const panel = e.target.closest(".dossier");
        if (
          panel &&
          (e.deltaY < 0 ? panel.scrollTop > 1 : panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1)
        )
          return;
      }
      e.preventDefault();
      if (root.current?.dataset.transit !== undefined) return;
      const now = performance.now();
      if (now - lastWheel > 170 || Math.sign(e.deltaY) !== Math.sign(amount)) amount = 0;
      lastWheel = now;
      if (now - lastStep < 800) return;
      amount += e.deltaY * (e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? innerHeight : 1);
      if (Math.abs(amount) < 38) return;
      const current = Math.round(window.scrollY / Math.max(1, document.getElementById("archive")!.offsetTop));
      jump(current + Math.sign(amount));
      lastStep = now;
      amount = 0;
    };
    function key(e: KeyboardEvent) {
      if (menu.current?.open) return;
      if (
        e.repeat &&
        root.current?.dataset.transit !== undefined &&
        ["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(e.key)
      ) {
        e.preventDefault();
        return;
      }
      if (e.target instanceof Element && ["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(e.key)) {
        const panel = e.target.closest(".dossier");
        if (
          panel &&
          (/Down/.test(e.key)
            ? panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1
            : panel.scrollTop > 1)
        )
          return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey || selected !== null) return;

      if (["ArrowUp", "ArrowDown", "PageDown", "PageUp", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const current = Math.round(
          window.scrollY / Math.max(1, document.getElementById("archive")!.offsetTop),
        );
        jump(
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? sections.length - 1
              : current + (/Down/.test(e.key) ? 1 : -1),
        );
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const current = Math.round(
          window.scrollY / Math.max(1, document.getElementById("archive")!.offsetTop),
        );
        if (current === 1 && !grid && !still && motion.current) {
          motion.current.spin(e.key === "ArrowRight" ? 1 : -1);
          return;
        }
        const id = sections[current + (e.key === "ArrowRight" ? 1 : -1)];
        if (id) document.getElementById(id)?.scrollIntoView();
      }
    }
    document.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: false });
    return () => {
      document.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [grid, selected, still]);
  function drag(e: ReactPointerEvent<HTMLDivElement>) {
    if (!press.current || !e.isPrimary || !e.buttons || grid || still) return;
    const dx = e.clientX - press.current.x,
      dy = e.clientY - press.current.y;
    if (!swiped.current && Math.hypot(dx, dy) < 6) return;
    swiped.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    motion.current?.drag(dx, dy);
    press.current = { x: e.clientX, y: e.clientY };
  }
  const links = (
    <>
      {sections.map((id, i) => (
        <a
          href={"#" + id}
          key={id}
          aria-current={visible(i) ? "location" : undefined}
          onClick={(event) => {
            menu.current?.close();
            if (Math.abs(scene - i) > 1 && !event.metaKey && !event.ctrlKey) {
              event.preventDefault();
              history.pushState(null, "", "#" + id);
              document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
            }
          }}
        >
          {labels[i]}
        </a>
      ))}
      <Link href="/blog" onClick={() => menu.current?.close()}>
        Blog
      </Link>
    </>
  );
  return (
    <div
      ref={root}
      className="orbital"
      data-grid={grid || still}
      data-still={still}
      data-reading={selected !== null}
    >
      <a href="#archive" className="skip">
        Skip to work
      </a>
      <header className="cockpit">
        <a href="#launch" className="mission-brand" aria-label="Orbit home">
          <Monogram />
          Orbit
        </a>
        <nav aria-label="Portfolio">{links}</nav>
        <div className="orbit-tools">
          {!reduced && (
            <button
              className="disk motion-switch"
              aria-label={paused ? "Resume motion" : "Pause motion"}
              onClick={() => setPaused(!paused)}
            >
              <svg viewBox="0 0 18 18" fill="currentColor" width="16" aria-hidden="true">
                <path d={paused ? "M4 2v14l11-7z" : "M4 2h3v14H4zM11 2h3v14h-3z"} />
              </svg>
            </button>
          )}
          <Link href="/" className="exit-orbit" prefetch={false}>
            Main site
            <Arrow />
          </Link>
          <button
            className="disk menu-trigger"
            aria-label="Open navigation"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <svg
              width="18"
              height="12"
              viewBox="0 0 18 12"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M0 2h18M0 10h18" />
            </svg>
          </button>
        </div>
      </header>
      <dialog className="flight-menu" ref={menu} aria-label="Orbit navigation">
        <button aria-label="Close navigation" className="disk" onClick={() => menu.current?.close()}>
          ×
        </button>
        <nav>{links}</nav>
      </dialog>
      <main id="main">
        <div className="trip" aria-hidden="true">
          {sections.map((id) => (
            <div id={id} key={id} />
          ))}
        </div>
        <div className="universe">
          <div className="cosmos" aria-hidden="true">
            <div className="planet-plate">
              <Image
                src="/images/orbit/earth.webp"
                fill
                unoptimized
                fetchPriority="high"
                loading="eager"
                alt=""
              />
              <div className="searchlight" />
            </div>
            <div className="eclipse" />
            <canvas className="star-field" />
          </div>
          <section className="departure phase" inert={!visible(0)} aria-labelledby="identity">
            <div className="spacewalker">
              <Image
                src="/images/orbit/eva.webp"
                width={1122}
                height={1402}
                unoptimized
                loading="eager"
                fetchPriority="high"
                alt="Astronaut floating over the Earth at sunrise"
              />
            </div>
            <div className="call-sign">
              <div className="telemetry">
                <i /> AI/ML Engineer &amp; Researcher
              </div>
              <h1 id="identity">
                <span>Adithya</span>{" "}
                <span>
                  S Nair<b>.</b>
                </span>
              </h1>
              <a className="burn" href="#archive">
                Explore work <Arrow down />
              </a>
            </div>
          </section>
          <section className="vault phase" inert={!visible(1)} aria-labelledby="work-name">
            <div className="vault-top">
              <h2 id="work-name">
                Selected work<span> / {count(entries.length - 1)}</span>
              </h2>
              {!still && (
                <button className="view-switch" onClick={() => setGrid(!grid)}>
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 18 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    {grid ? <circle cx="9" cy="9" r="7" /> : <path d="M1 3h16M1 9h16M1 15h16" />}
                  </svg>
                  {grid ? "Sphere" : "Index"}
                </button>
              )}
            </div>
            <div
              className="cloud"
              onPointerDown={(e) => {
                if (e.button === 0 && e.isPrimary) {
                  swiped.current = false;
                  press.current = { x: e.clientX, y: e.clientY };
                }
              }}
              onPointerMove={drag}
              onPointerUp={() => {
                press.current = null;
              }}
              onPointerCancel={() => {
                press.current = null;
              }}
              onPointerLeave={() => {
                if (!swiped.current) press.current = null;
              }}
            >
              {entries.map((item, i) => (
                <button
                  className="memory"
                  key={item.name}
                  onClick={(e) => {
                    if (e.detail === 0 || !swiped.current) setSelected(i);
                  }}
                  aria-label={"Open " + item.name}
                  aria-haspopup="dialog"
                >
                  <Picture index={item.shot} />
                  <span className="artifact-title">
                    <small>{count(i)}</small>
                    {item.name}
                  </span>
                  <Arrow />
                </button>
              ))}
            </div>
            <div className="orbit-hint telemetry">↔ &nbsp; Drag to rotate &nbsp; / &nbsp; Select to open</div>
          </section>
          <section className="credentials phase" inert={!visible(2)} aria-labelledby="profile-title">
            <Background profile={profile} />
          </section>
          <section className="arrival phase" inert={!visible(3)} aria-labelledby="return-title">
            <div className="bio-heading">
              <Image src={profile.image} width={86} height={86} alt={profile.name} />
              <div>
                {profile.name}
                <span className="telemetry">Kottayam, India</span>
              </div>
            </div>
            <h2 id="return-title">
              Get in touch<b>.</b>
            </h2>
            <p>
              I build AI tools for radiologists and students. I’m currently studying for my MTech at Amrita
              and working on VidyaPath.
            </p>
            <a className="orbit-email" href={"mailto:" + profile.email}>
              {profile.email}
              <Arrow />
            </a>
            <div className="outbound">
              {[
                ["Résumé", profile.resume],
                ["GitHub", profile.github],
                ["LinkedIn", profile.linkedin],
                ["Blog", "/blog"],
              ].map(([label, link]) => (
                <a key={label} href={link}>
                  {label}
                  <Arrow />
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <div className="station-nav" aria-label="Scene navigation" role="navigation">
        {sections.map((id, i) => (
          <a
            key={id}
            aria-label={"Go to " + labels[i]}
            href={"#" + id}
            aria-current={visible(i) ? "step" : undefined}
          >
            <span />
          </a>
        ))}
      </div>
      <div className="readout telemetry" role="navigation" aria-label="Scene progress">
        <div className="meter" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{labels[scene]}, scene </span>
          {count(scene)}
          <i />
          <span className="sr-only">of </span>04
        </div>
        <a className="prompt" href={["#archive", "#profile", "#contact", "#launch"][scene]}>
          <Arrow down />
          {["Scroll to explore", "Profile", "Contact", "Back to top"][scene]}
        </a>
        <span className="coordinates">9.59° N &nbsp; 76.52° E</span>
      </div>
      {selected !== null && <Story items={entries} initial={selected} close={() => setSelected(null)} />}
    </div>
  );
}
