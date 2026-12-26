import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile, siteUrl } from "@/content/story";
import { person, website } from "@/content/identity";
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
// Subsets: the signature and greeting, and the one Malayalam word in the hero.
// Rebuild them (docs/portfolio-refresh.md) before using either font for new text.
const script = localFont({
  variable: "--font-script",
  src: "../fonts/Caveat-Signature.woff2",
  weight: "600 700",
  display: "swap",
});
const malayalam = localFont({
  variable: "--font-malayalam",
  src: "../fonts/NotoSansMalayalam-Greeting.woff2",
  weight: "550",
  display: "swap",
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
  publisher: profile.name,
  verification: { google: "XY2vsY-mUzFjv9oOW52A2wv7BzsKVXxAIZABVJxDqdI" },
};
const graph = { "@context": "https://schema.org", "@graph": [person, website] };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={[body.variable, heading.variable, script.variable, malayalam.variable].join(" ")}
      data-scroll-behavior="smooth"
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Adithya S Nair · Field notes"
          href={siteUrl + "/feed.xml"}
        />
        <link rel="describedby" type="application/json" href={siteUrl + "/profile.json"} />
        <link rel="describedby" type="text/plain" href={siteUrl + "/llms.txt"} />
        <link rel="me" href={profile.github} />
        <link rel="me" href={profile.linkedin} />
        <link rel="me" href={profile.huggingface} />
      </head>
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
