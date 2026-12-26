import Image from "next/image";
import Link from "next/link";
import {
  college,
  experience,
  faq,
  profile,
  projects,
  research,
  smallerBuilds,
  updated,
} from "@/content/story";
import { posts } from "@/content/blog";
import { Arrow } from "./Icons";
import { Navigation } from "./Navigation";
import { JournalFooter } from "./JournalChrome";
import { Journey } from "./journey/Journey";
import { Tools } from "./Tools";

function Intro() {
  return (
    <section className="hero" aria-labelledby="name">
      <Image
        className="sky"
        src="/images/kerala-backwaters.webp"
        alt=""
        fill
        sizes="(max-width:700px) 400px, (orientation:portrait) 240vw, 100vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className="reflections" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 53) % 99) + "%",
              top: ((i * 37) % 95) + "%",
              animationDelay: -i * 0.23 + "s",
              width: 1 + (i % 5) + "%",
            }}
          />
        ))}
      </div>
      <div className="wrap scene">
        <div className="intro">
          <div className="greeting">
            <span lang="ml">നമസ്കാരം</span>
            <svg viewBox="0 0 54 14" width="42" aria-hidden="true">
              <path
                d="M2 8q24-4 50-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Hello, I’m
          </div>
          <h1 id="name">
            Adithya S Nair<span>.</span>
          </h1>
          <p className="role">{profile.role}</p>
          <p className="intro-text">
            I’m from Kottayam, Kerala, India. I build AI tools for radiologists
            and students, and I’m pursuing my MTech in AI &amp; ML at Amrita.
          </p>
          <div className="actions">
            <a className="button" href="#journey">
              My story <Arrow down />
            </a>
            <a className="resume" href="#work">
              View work
            </a>
            <a
              className="resume"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <Arrow />
            </a>
          </div>
        </div>
        <div className="birds" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 46 26" fill="currentColor">
              <path d="M23 17Q16 7 0 8Q15 11 23 21Z" />
              <path d="M23 17Q30 4 46 3Q31 8 23 21Z" />
            </svg>
          ))}
        </div>
        <div className="avatar">
          <Image
            src="/images/adithya-avatar.webp"
            width={1122}
            height={1402}
            alt="Illustrated portrait of Adithya S Nair beside the Kerala backwaters"
            sizes="(max-width:700px) 350px, (max-width:1500px) 54vw, 720px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="wrap block-space work" id="work">
      <h2>
        Selected work
        <svg aria-hidden="true" viewBox="0 0 157 15" fill="none">
          <path
            d="M2 12Q72 0 155 6Q81 5 35 13"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <article
            key={p.slug}
            className={"project" + (i === 0 ? " featured" : "")}
          >
            <div className="cover">
              <Image
                src={"/images/" + p.slug + ".webp"}
                width={971}
                height={531}
                sizes="(max-width:700px) 92vw, (max-width:1400px) 56vw, 740px"
                alt=""
              />
              {i === 0 && p.preview && (
                <Image
                  className="print"
                  src={p.preview}
                  width={2048}
                  height={1090}
                  sizes="(max-width:700px) 80vw, 640px"
                  alt={p.alt}
                />
              )}
            </div>
            <div className="project-copy">
              <h3>
                <Link href={"/work/" + p.slug}>{p.name}</Link>
              </h3>
              <p>{p.summary}</p>
              <div className="project-actions">
                <span aria-hidden="true">Read case study</span>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer">
                    Visit {p.name}
                    <Arrow />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <details className="archive">
        <summary>Earlier experiments</summary>
        {smallerBuilds.map(([year, title, desc]) => (
          <div key={title}>
            <span>{year}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </details>
    </section>
  );
}
function Research() {
  return (
    <section id="research" className="research">
      <div className="wrap block-space split">
        <div>
          <p className="label">Research · Co-author</p>
          <h2>{research.title}</h2>
          <p className="status">{research.status}</p>
          <div
            className="parameter-chart"
            role="img"
            aria-label="Trainable parameters relative to full fine-tuning. SPARE uses 2 percent."
          >
            <div>
              Full fine-tuning <span>100%</span>
            </div>
            <i />
            <div>
              SPARE <span>2%</span>
            </div>
            <i />
          </div>
        </div>
        <div>
          <h3>{research.fullTitle}</h3>
          <p>{research.summary}</p>
          <p>{research.result}</p>
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <section className="wrap block-space about" id="about">
      <div className="portrait">
        <Image
          src={profile.image}
          width={1108}
          height={1420}
          sizes="(max-width:700px) 190px, (max-width:1200px) 30vw, 324px"
          alt="Adithya S Nair"
        />
        <span>Adithya S Nair</span>
      </div>
      <div className="bio">
        <h2>About me</h2>
        <p>
          I spent a year and a half working remotely with{" "}
          <a
            className="body-link"
            href={experience[1].url}
            target="_blank"
            rel="noreferrer"
          >
            Doctreen
          </a>
          ’s team in Montpellier, France. I started out testing how different
          language models handled medical reports and went on to build the
          services that generated them. One change to the way I formatted model
          inputs cut token use by nearly 40%.
        </p>
        <h3 id="education">Education</h3>
        <a
          className="campus-link"
          href={college.url}
          target="_blank"
          rel="noreferrer"
        >
          <Image
            unoptimized
            src="/brands/amrita.webp"
            width={114}
            height={39}
            alt=""
          />
          <span>
            {college.name}
            <small>{college.location}</small>
          </span>
          <Arrow />
        </a>
        <p className="programme">{college.programme}</p>
        {college.degrees.map((d) => (
          <details key={d.degree}>
            <summary>
              <span>{d.degree}</span>
              <small>{d.period}</small>
            </summary>
            <p>{d.detail}</p>
          </details>
        ))}
        <h3 id="experience">Experience</h3>
        {experience.map((row) => (
          <details key={row.role}>
            <summary>
              <span className="role-with-logo">
                <Image
                  unoptimized
                  className={"org-mark " + row.logo}
                  src={"/brands/" + row.logo + ".webp"}
                  width={35}
                  height={35}
                  alt=""
                />
                <span>
                  {row.role} <span>at {row.company}</span>
                </span>
              </span>
              <small>{row.period}</small>
            </summary>
            <p>{row.note}</p>
            <a
              className="inline-link"
              href={row.url}
              target="_blank"
              rel="noreferrer"
            >
              {row.company} <Arrow />
            </a>
          </details>
        ))}
        <Tools />
      </div>
    </section>
  );
}
function Community() {
  return (
    <section id="community" className="community">
      <div className="wrap block-space">
        <h2>Community</h2>
        <div className="community-story">
          <h3>ACM at Amritapuri</h3>
          <p className="statement">
            I joined as a student member in 2022, mentored the AI Club and spent
            a year and a half as chairperson. Our chapter grew to over 200
            members and we ran national hackathons. I now serve on the Advisory
            Council.
          </p>
          <details>
            <summary>Talks, events &amp; school visits</summary>
            <p>
              In August 2026, I spoke at the launch of the LBSITW ACM-W chapter
              in Trivandrum. My session, “Beyond the Classroom”, covered applied
              AI, product development and the move from campus to industry.
            </p>
            <p>
              Closer to home, I taught an introduction to AI at Sreyas Public
              School in Kottayam through Decoding AI. I also coordinated the
              ICPC Asia West Regional Finals on campus and helped with logistics
              for Vidyut.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
function Journal() {
  return (
    <section id="journal" className="wrap block-space">
      <div className="journal-heading">
        <h2>Journal</h2>
        <Link className="inline-link" href="/blog">
          All writing
        </Link>
      </div>
      <div className="writing">
        {posts.map((post) => (
          <Link href={"/blog/" + post.slug} key={post.slug}>
            <div className="writing-art">
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(max-width:700px) 90vw, 45vw"
              />
            </div>
            <small>
              <time dateTime={post.published}>{post.publishedLabel}</time> ·{" "}
              {post.readingTime}
            </small>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
export default function PortfolioExperience() {
  return (
    <>
      <Navigation home />
      <main id="main" tabIndex={-1}>
        <Intro />
        <Journey />
        <Work />
        <Research />
        <About />
        <Community />
        <Journal />
        <section className="wrap split block-space divided" id="faq">
          <div>
            <h2>Questions</h2>
            <small>
              Updated{" "}
              <time dateTime={updated}>
                {new Date(updated).toLocaleDateString("en-GB", {
                  timeZone: "Asia/Kolkata",
                  dateStyle: "long",
                })}
              </time>
            </small>
          </div>
          <div>
            {faq.map((item) => (
              <details key={item.id} id={item.id}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <JournalFooter />
    </>
  );
}
