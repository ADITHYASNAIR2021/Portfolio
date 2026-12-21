import { posts } from "./blog";
import {
  profile,
  siteUrl,
  updated,
  projects,
  college,
  experience,
  faq,
  skillGroups,
  research,
  smallerBuilds,
} from "./story";
import { person } from "./identity";

// Only public portfolio facts. Site-specific fields live outside the schema.org graph.
export const directory = {
  updated,
  url: siteUrl + "/",
  person: { "@context": "https://schema.org", ...person },
  resume: siteUrl + profile.resume,
  education: college,
  experience,
  research: { ...research, role: "Co-author", url: siteUrl + "/#research" },
  projects: projects.map(({ name, category, period, summary, highlight, stack, slug, url }) => ({
    name,
    category,
    period,
    summary,
    highlight,
    stack,
    caseStudy: siteUrl + "/work/" + slug,
    liveSite: url,
  })),
  otherProjects: smallerBuilds.map(([year, name, summary]) => ({ year, name, summary })),
  skills: Object.fromEntries(skillGroups),
  community: {
    url: siteUrl + "/#community",
    summary:
      "Former chairperson of the Amrita ACM student chapter at Amritapuri, AI Club mentor and Advisory Council member.",
  },
  writing: posts.map(({ title, slug, description, published, modified, category }) => ({
    title,
    description,
    published,
    modified,
    category,
    url: siteUrl + "/blog/" + slug,
  })),
  questions: faq.map(({ id, question, answer }) => ({ url: siteUrl + "/#" + id, question, answer })),
  links: {
    interactive: siteUrl + "/creative",
    blog: siteUrl + "/blog",
    feed: siteUrl + "/feed.xml",
    sitemap: siteUrl + "/sitemap.xml",
    index: siteUrl + "/llms.txt",
    full: siteUrl + "/llms-full.txt",
  },
};
export const discoveryHeaders = {
  "Access-Control-Allow-Origin": "*",
  "X-Robots-Tag": "noindex, follow",
  Link: "<" + siteUrl + '/>; rel="describes"; type="text/html"',
};
