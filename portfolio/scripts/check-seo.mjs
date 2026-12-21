import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");

const site = "https://adithyasnair.vercel.app";
const origin = new URL(process.argv[2] || site).origin;
const name = "Adithya S Nair";
async function get(path, type, agent = "PortfolioCheck/1.0") {
  const response = await fetch(new URL(path, origin), {
    redirect: "manual",
    headers: { "User-Agent": agent },
    signal: AbortSignal.timeout(18000),
  });
  assert.equal(response.status, 200, agent + " " + path + " returned " + response.status);
  assert.ok(response.headers.get("content-type")?.startsWith(type), path + " " + type);
  if (type === "text/html" || type === "application/pdf")
    assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex|none/i, path);
  return response;
}
const read = async (path, type) => (await get(path, type)).text();
const robots = await read("/robots.txt", "text/plain");
assert.match(robots, /user-agent:\s*\*\s+allow:\s*\/\s/i);
assert.doesNotMatch(robots, /disallow:/i);
assert.ok(robots.includes(site + "/sitemap.xml"));
const xml = await read("/sitemap.xml", "application/xml");
const locations = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
assert.equal(new Set(locations).size, locations.length);
const images = new Set(Array.from(xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g), (match) => match[1]));
const data = JSON.parse(await read("/profile.json", "application/json"));
assert.equal(data.person.name, name);
const pages = [
  site + "/",
  site + "/creative",
  site + "/blog",
  data.resume,
  ...data.projects.map((p) => p.caseStudy),
  ...data.writing.map((p) => p.url),
];
assert.deepEqual(locations.sort(), pages.sort());
const index = await read("/llms.txt", "text/plain");
const full = await read("/llms-full.txt", "text/plain");
const rss = await read("/feed.xml", "application/rss+xml");
assert.equal(rss.match(/<item>/g)?.length, data.writing.length);
for (const post of data.writing) assert.ok(rss.includes(post.url));
for (const job of data.experience) assert.ok(full.includes(job.company));
for (const text of [index, full]) assert.ok(text.includes(name));
const titles = new Set(),
  descriptions = new Set(),
  links = new Set();
for (const canonical of locations) {
  assert.equal(new URL(canonical).origin, site);
  const path = new URL(canonical).pathname;
  assert.ok(index.includes(canonical), path + " missing from llms.txt");
  if (path.endsWith(".pdf")) {
    const pdf = await get(path, "application/pdf");
    assert.equal(
      Buffer.from(await pdf.arrayBuffer())
        .subarray(0, 5)
        .toString(),
      "%PDF-",
    );
    continue;
  }
  const doc = parse(await read(path, "text/html"));
  const attr = (selector, field = "content") => doc.querySelector(selector)?.getAttribute(field);
  const title = doc.querySelector("title")?.text;
  const description = attr('meta[name="description"]');
  assert.ok(title?.includes(name) && description, path + " title or description missing");
  assert.ok(!titles.has(title) && !descriptions.has(description), path + " duplicate metadata");
  titles.add(title);
  descriptions.add(description);
  assert.equal(doc.querySelectorAll("h1").length, 1, path);
  assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
  assert.equal(new URL(attr('link[rel="canonical"]', "href")).href, canonical);
  assert.equal(new URL(attr('meta[property="og:url"]')).href, canonical);
  assert.equal(attr('link[type="application/rss+xml"]', "href"), site + "/feed.xml");
  assert.equal(attr('link[rel="describedby"][type="application/json"]', "href"), site + "/profile.json");
  for (const meta of doc.querySelectorAll('meta[name="robots"],meta[name="googlebot"]'))
    assert.doesNotMatch(meta.getAttribute("content"), /noindex|nofollow|none|nosnippet/i, path);
  const schemas = doc.querySelectorAll('script[type="application/ld+json"]').flatMap((s) => {
    const v = JSON.parse(s.rawText);
    return v["@graph"] ?? [v];
  });
  for (const node of schemas) {
    for (const date of [node.dateModified, node.datePublished]) {
      if (date) {
        assert.match(date, /T[0-9:]+(Z|[+-]\d{2}:\d{2})$/, path + " missing time or timezone");
        assert.ok(Number.isFinite(Date.parse(date)), path + " invalid timestamp");
      }
    }
  }
  const person = schemas.find((node) => node["@type"] === "Person");
  assert.equal(person.name, name);
  assert.deepEqual(person.sameAs, data.person.sameAs);
  if (path === "/") {
    assert.equal(schemas.find((n) => n["@type"] === "ProfilePage").mainEntity["@id"], person["@id"]);
    const faq = schemas.find((n) => n["@type"] === "FAQPage");
    assert.equal(faq.mainEntity.length, data.questions.length);
    for (const item of faq.mainEntity) {
      const block = doc.querySelector(new URL(item["@id"]).hash);
      assert.equal(block?.querySelector("summary")?.text, item.name);
      assert.equal(block?.querySelector("p")?.text, item.acceptedAnswer.text);
    }
  }
  if (/^\/(blog|work)\//.test(path)) {
    const post = schemas.find((n) => ["BlogPosting", "Article"].includes(n["@type"]));
    assert.equal(post.author["@id"], person["@id"]);
    assert.equal(post.mainEntityOfPage, canonical);
    assert.ok(schemas.some((n) => n["@type"] === "BreadcrumbList"));
  }
  for (const link of doc.querySelectorAll("a[href]")) {
    const to = new URL(link.getAttribute("href"), canonical);
    if (to.origin === site) links.add(to.origin + to.pathname);
  }
  images.add(attr('meta[property="og:image"]'));
  images.add(attr('meta[name="twitter:image"]'));
  console.log("OK", path, title);
}
for (const page of pages) assert.ok(links.has(page), page + " missing internal links");
for (const image of images) {
  assert.equal(new URL(image).origin, site);
  const response = await get(new URL(image).pathname, "image/");
  assert.ok((await response.arrayBuffer()).byteLength > 0);
}
for (const agent of [
  "Googlebot",
  "bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "PerplexityBot",
]) {
  const res = await get("/", "text/html", agent);
  const doc = parse(await res.text());
  assert.ok(doc.querySelector("h1")?.text.includes(name), agent);
  assert.equal(
    doc.querySelector('meta[name="description"]')?.getAttribute("content"),
    data.person.description,
    agent,
  );
  console.log(agent, "received the profile in HTML");
}
const missing = await fetch(origin + "/work/nonexistent-project-check");
assert.equal(missing.status, 404);
console.log(
  "Verified",
  locations.length,
  "sitemap URLs,",
  images.size,
  "images, robots, RSS, JSON and text profiles on",
  origin,
);
