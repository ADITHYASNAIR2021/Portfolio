import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { college, profile, siteUrl } from "@/content/story";
import "./globals.css";

const body = localFont({
  variable: "--font-body",
  src: "../fonts/Satoshi-Variable.woff2",
  weight: "300 900",
  display: "swap",
});
const heading = localFont({
  variable: "--font-heading",
  src: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-standard-normal.woff2",
  weight: "100 900",
  display: "swap",
});
const script = localFont({
  variable: "--font-script",
  src: "../../node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2",
  weight: "400 700",
  display: "swap",
});
const malayalam = localFont({
  variable: "--font-malayalam",
  src: "../../node_modules/@fontsource-variable/noto-sans-malayalam/files/noto-sans-malayalam-malayalam-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
});
const title = profile.name + " | " + profile.role;
export const viewport: Viewport = { themeColor: "#d7ebf4", colorScheme: "light" };
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | " + profile.name },
  description: profile.description,
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  verification: { google: "XY2vsY-mUzFjv9oOW52A2wv7BzsKVXxAIZABVJxDqdI" },
};
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": siteUrl + "/#person",
      name: profile.name,
      url: siteUrl + "/",
      image: siteUrl + profile.image,
      jobTitle: "AI/ML Engineer",
      description: profile.description,
      email: "mailto:" + profile.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kottayam",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      knowsLanguage: ["Malayalam", "English", "Hindi"],
      alumniOf: { "@type": "CollegeOrUniversity", name: college.name, url: college.url },
      sameAs: [profile.github, profile.linkedin, profile.huggingface],
      knowsAbout: [
        "Medical image analysis",
        "Retrieval-augmented generation",
        "Large language models",
        "Computational pathology",
        "AI agent evaluation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl + "/",
      name: profile.name,
      publisher: { "@id": siteUrl + "/#person" },
      inLanguage: "en-IN",
    },
  ],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={[body.variable, heading.variable, script.variable, malayalam.variable].join(" ")}
      data-scroll-behavior="smooth"
    >
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
