import { directory as d, discoveryHeaders } from "@/content/discovery";
import { profile, siteUrl } from "@/content/story";

export const dynamic = "force-static";
export function GET() {
  const lines = [
    "# " + profile.name,
    "",
    "> " + profile.description,
    "",
    "## Profile",
    "",
    "- [Portfolio](" + d.url + "): Biography and selected work.",
    "- [Résumé](" + d.resume + "): PDF with education, employment and project history.",
    "- [Education and experience](" +
      siteUrl +
      "/#about): Amrita Vishwa Vidyapeetham, Doctreen and CodrantLabs.",
    "- [Community](" + d.community.url + "): " + d.community.summary,
    "- [Questions](" + siteUrl + "/#faq): Location, background, availability and research status.",
    "",
    "## Work and research",
    "",
    ...d.projects.map((p) => "- [" + p.name + "](" + p.caseStudy + "): " + p.summary),
    "- [SPARE](" + d.research.url + "): " + d.research.fullTitle + ". " + d.research.status + ".",
    "",
    "## Writing",
    "",
    "- [Field notes](" + d.links.blog + "): Essays on AI systems.",
    ...d.writing.map((p) => "- [" + p.title + "](" + p.url + "): " + p.description),
    "",
    "## Contact",
    "",
    "- [Email](mailto:" + profile.email + "): " + profile.email,
    "- [LinkedIn](" + profile.linkedin + ")",
    "- [GitHub](" + profile.github + ")",
    "- [Hugging Face](" + profile.huggingface + ")",
    "",
    "## Optional",
    "",
    "- [Full text](" +
      d.links.full +
      "): Profile, experience, research, projects and questions in one document.",
    "- [JSON profile](" + siteUrl + "/profile.json): Structured portfolio data.",
    "- [Orbit](" + d.links.interactive + "): Interactive portfolio.",
    "- [Sitemap](" + d.links.sitemap + ")",
    "- [RSS](" + d.links.feed + ")",
  ];
  return new Response(lines.join("\n") + "\n", {
    headers: { ...discoveryHeaders, "Content-Type": "text/plain; charset=utf-8" },
  });
}
