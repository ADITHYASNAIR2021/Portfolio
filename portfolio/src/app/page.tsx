import "./journey.css";
import type { Metadata } from "next";
import PortfolioExperience from "@/components/PortfolioExperience";
import { faq, profile, projects, research, siteUrl, updated } from "@/content/story";

const title = profile.name + " | " + profile.role;
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: profile.description,
    siteName: profile.name,
    url: "/",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    title,
    description: profile.description,
    card: "summary_large_image",
    images: ["/opengraph-image"],
  },
};
const person = { "@id": siteUrl + "/#person" };
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": siteUrl + "/#profile",
      url: siteUrl + "/",
      name: title,
      dateModified: updated,
      mainEntity: person,
      isPartOf: { "@id": siteUrl + "/#website" },
      hasPart: projects.map((project) => ({
        "@type": "WebPage",
        url: siteUrl + "/work/" + project.slug,
        name: project.name,
        description: project.summary,
      })),
      mentions: {
        "@type": "ScholarlyArticle",
        "@id": siteUrl + "/#research",
        name: research.title + ": " + research.fullTitle,
        creativeWorkStatus: research.status,
        author: person,
        description: research.summary,
      },
    },
    {
      "@type": "FAQPage",
      "@id": siteUrl + "/#faq",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        "@id": siteUrl + "/#" + item.id,
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <PortfolioExperience />
    </>
  );
}
