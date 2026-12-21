import { author } from "@/content/identity";
import type { Metadata } from "next";
import { JournalHeader, JournalFooter } from "@/components/JournalChrome";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import "./blog.css";
import { posts } from "@/content/blog";
import { siteUrl, profile } from "@/content/story";
const title = "AI Systems Journal";
const description =
  "Adithya S Nair writes about evaluating agent memory, recovering from failed tool calls and building AI systems that can pause and resume.";
const social = { title: title + " | " + profile.name, description, images: ["/blog/opengraph-image"] };
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { ...social, url: "/blog", type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};
const blog = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": siteUrl + "/blog#blog",
  name: title,
  url: siteUrl + "/blog",
  description,
  author,
  isPartOf: { "@id": siteUrl + "/#website" },
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    "@id": siteUrl + "/blog/" + p.slug + "#article",
    author,
    description: p.description,
    image: siteUrl + p.image,
    headline: p.title,
    url: siteUrl + "/blog/" + p.slug,
    datePublished: p.published + "T09:00:00+05:30",
    dateModified: p.modified,
  })),
};
export default function Blog() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blog).replace(/</g, "\\u003c") }}
      />
      <JournalHeader />
      <main className="wrap block-space field-notes" id="main">
        <header>
          <div>
            <span className="label">
              Adithya S Nair / Blog ·{" "}
              <a className="body-link" href="/feed.xml">
                RSS
              </a>
            </span>
            <h1>
              Field notes<span>.</span>
            </h1>
          </div>
          <p>
            What breaks when an AI agent has to remember a correction, recover from a crash, or pick up where
            it left off? These are my notes from testing those edges.
          </p>
        </header>
        {posts.map((p, i) => (
          <article key={p.slug}>
            <Link href={"/blog/" + p.slug}>
              <div className="note-art">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  loading={i === 0 ? "eager" : "lazy"}
                  sizes="(max-width:760px) 90vw, 42vw"
                />
              </div>
              <div>
                <small>
                  {p.category} · {p.readingTime}
                </small>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <div className="byline">
                  <time dateTime={p.published}>{p.publishedLabel}</time>
                  <strong>
                    Read essay <Arrow />
                  </strong>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </main>
      <JournalFooter />
    </>
  );
}
