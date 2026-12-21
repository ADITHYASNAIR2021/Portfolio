import { posts } from "@/content/blog";
import { siteUrl, profile } from "@/content/story";

export const dynamic = "force-static";

function xml(s: string) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const items = posts.map((post) => {
    const url = xml(siteUrl + "/blog/" + post.slug);
    return `<item>
<title>${xml(post.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<description>${xml(post.description)}</description>
<category>${xml(post.category)}</category>
<pubDate>${new Date(post.published + "T09:00:00+05:30").toUTCString()}</pubDate>
</item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${xml(profile.name)} · Field notes</title>
<link>${siteUrl}/blog</link>
<atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
<language>en-IN</language>
<description>Essays on building and evaluating AI agents by ${xml(profile.name)}.</description>
${items.join("\n")}
</channel></rss>`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
