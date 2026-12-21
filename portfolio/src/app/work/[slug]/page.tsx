import { author } from "@/content/identity";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, siteUrl, profile, updated } from "@/content/story";
import { JournalHeader, JournalFooter } from "@/components/JournalChrome";
import { Arrow } from "@/components/Icons";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
function findProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProject((await params).slug);
  const url = "/work/" + p.slug;
  const title = p.name + " – " + p.category;
  const social = {
    title: title + " | " + profile.name,
    description: p.summary,
    images: ["/images/" + p.slug + ".webp"],
  };
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { ...social, url, type: "article" },
    twitter: { ...social, card: "summary_large_image" },
  };
}
export default async function Project({ params }: Props) {
  const p = findProject((await params).slug);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const url = siteUrl + "/work/" + p.slug;
  const cover = "/images/" + p.slug + ".webp";
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": url + "#article",
        mainEntityOfPage: url,
        headline: p.name + " – " + p.category,
        description: p.summary,
        author,
        publisher: author,
        url,
        inLanguage: "en-IN",
        isPartOf: { "@id": siteUrl + "/#website" },
        dateModified: updated,
        image: siteUrl + cover,
        about: {
          "@type": "CreativeWork",
          name: p.name,
          url: p.url,
          description: p.summary,
          keywords: p.stack,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Portfolio", item: siteUrl + "/" },
          { "@type": "ListItem", position: 2, name: p.name, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
      />
      <JournalHeader />
      <main id="main" className="wrap case">
        <Link className="inline-link" href="/#work">
          ← Selected work
        </Link>
        <article>
          <header>
            <div>
              <span className="label role-with-logo">
                {p.logo && (
                  <Image
                    unoptimized
                    src={"/brands/" + p.logo + ".webp"}
                    className={"org-mark " + p.logo}
                    width={44}
                    height={44}
                    alt=""
                  />
                )}
                {p.category}
              </span>
              <h1>{p.name}</h1>
              <p>{p.summary}</p>
              <small>
                {p.period} ·{" "}
                <Link href="/#about" rel="author" className="body-link">
                  {profile.name}
                </Link>
              </small>
              {p.url && (
                <a className="button" target="_blank" rel="noreferrer" href={p.url}>
                  Visit {p.name} <Arrow />
                </a>
              )}
            </div>
            <Image
              src={cover}
              width={971}
              height={531}
              alt=""
              loading="eager"
              sizes="(max-width: 900px) 90vw, 50vw"
            />
          </header>
          <div className="case-copy">
            <div className="case-focus">{p.highlight}</div>
            <p className="lead">{p.intro}</p>
            {p.notes.map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
            <p className="stack">
              <strong>Built with</strong> {p.stack}
            </p>
          </div>
          {p.preview && (
            <figure>
              <Image
                src={p.preview}
                width={2048}
                height={1090}
                sizes="(max-width: 1200px) 90vw, 1024px"
                alt={p.alt}
              />
              <figcaption>{p.name} · Website capture, November 2026</figcaption>
            </figure>
          )}
        </article>
        <Link href={"/work/" + next.slug} className="next-project">
          Next project{" "}
          <strong>
            {next.name} <Arrow />
          </strong>
        </Link>
      </main>
      <JournalFooter />
    </>
  );
}
