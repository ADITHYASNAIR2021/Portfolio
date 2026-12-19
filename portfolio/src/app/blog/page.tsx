import type { Metadata } from "next";
import { JournalHeader, JournalFooter } from "@/components/JournalChrome";
import { Writing } from "@/components/PortfolioExperience";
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
  author: { "@id": siteUrl + "/#person" },
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: siteUrl + "/blog/" + p.slug,
    datePublished: p.published,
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
      <main className="wrap block-space journal-page" id="main">
        <h1>Journal</h1>
        <p>Notes on building and testing AI agents.</p>
        <Writing heading="h2" />
      </main>
      <JournalFooter />
    </>
  );
}
