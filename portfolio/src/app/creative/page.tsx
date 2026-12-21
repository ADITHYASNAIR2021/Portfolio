import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { featuredPost, latestPost } from "@/content/blog";
import { college, experience, profile, projects, research, siteUrl } from "@/content/story";
import { Orbit } from "./Orbit";
import "./orbit.css";
import { author } from "@/content/identity";

const display = localFont({
  src: "../../fonts/ClashDisplay-Variable.woff2",
  weight: "200 700",
  display: "swap",
  variable: "--flight",
});
const title = "Orbit — Interactive portfolio";
const description =
  "Explore Adithya S Nair’s projects, research and writing in a rotating 3D archive, from AI for chest X-rays to tools for studying from textbooks.";
const images = ["/images/orbit/earth.webp"];
export const viewport: Viewport = { themeColor: "#030508", colorScheme: "dark" };
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/creative" },
  openGraph: { title: title + " | " + profile.name, description, url: "/creative", images },
  twitter: { card: "summary_large_image", title, description, images },
};

function project(slug: string, shot: number, story: string) {
  const p = projects.find((p) => p.slug === slug)!;
  return {
    shot,
    name: p.name,
    category: p.category,
    body: story,
    stack: p.stack,
    logo: p.logo,
    external: p.url,
    period: p.period,
    href: "/work/" + slug,
    action: "Read case study",
  };
}

const entries = [
  {
    name: "SPARE",
    category: "Research · Radiology",
    body: "Can we train a model to draft a report from a single chest X-ray on one GPU? We trained 4.1 million parameters, 98% fewer than full fine-tuning.",
    shot: 0,
    stack: "RAD-DINO, BioGPT, LoRA · One 40 GB A100 · 8 hours",
    period: research.status,
    action: "See research results",
    href: "/#research",
  },
  project(
    "vidyapath",
    1,
    "I built a study companion for CBSE students. Ask a question and the tutor traces its answer back to a passage in the right textbook.",
  ),
  project(
    "mitti-mitra",
    2,
    "A field can be miles from a reliable signal. My Android prototype uses a soil photo to suggest crops and keeps earlier scans available offline.",
  ),
  project(
    "malabar-coast",
    3,
    "As an AI consultant at CodrantLabs, I helped a restaurant in Scotland take orders and bookings online, with a live dashboard for the team on the floor.",
  ),
  {
    name: "Agent memory",
    category: "Journal · Evaluation",
    body: featuredPost.description,
    shot: 4,
    href: "/blog/" + featuredPost.slug,
    action: "Read essay",
  },
  {
    name: "Doctreen",
    category: "Experience · Medical imaging",
    body: "Working from Kerala with a team in Montpellier, I built pipelines for more than ten imaging modalities and cut the number of tokens used for reporting by nearly 40%.",
    shot: 5,
    external: experience[1].url,
    logo: experience[1].logo,
    stack: "FastAPI, Docker, DICOM, Python",
    period: "January 2025 – May 2026",
    href: "/#about",
    action: "View experience",
  },
  {
    name: "Kottayam",
    category: "Home · Kerala, India",
    body: "I’m from Kottayam. I studied computer science at Amrita’s Amritapuri campus and returned for my MTech in AI and machine learning.",
    shot: 6,
    external: college.url,
    logo: "amrita",
    href: "/#journey",
    action: "Follow my story",
  },
  {
    name: "Agent runtimes",
    category: "Journal · Infrastructure",
    body: latestPost.description,
    shot: 7,
    href: "/blog/" + latestPost.slug,
    action: "Read essay",
  },
  {
    name: "Amrita ACM",
    category: "Community · Amritapuri",
    body: "I joined the student chapter at Amrita, stayed to mentor the AI Club and eventually led a community of more than 200 people.",
    shot: 8,
    external: college.url,
    logo: "amrita",
    href: "/#community",
    action: "Explore community work",
  },
];
const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url: siteUrl + "/creative",
  author,
  about: author,
  isPartOf: { "@id": siteUrl + "/#website" },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: entries.map((item, i) => ({
      "@type": "ListItem",
      name: item.name,
      position: i + 1,
      url: siteUrl + item.href,
    })),
  },
  mentions: { "@type": "ScholarlyArticle", "@id": siteUrl + "/#research", name: research.fullTitle },
};
export default function Space() {
  return (
    <div className={display.variable + " orbit"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Orbit entries={entries} profile={profile} />
      <noscript>
        <div className="orbit-index">
          <h2>Index</h2>
          {entries.map((e) => (
            <a key={e.shot} href={e.href}>
              {e.name} — {e.category}
            </a>
          ))}
          <a href={"mailto:" + profile.email}>{profile.email}</a>
        </div>
      </noscript>
    </div>
  );
}
