import { directory as d, discoveryHeaders } from "@/content/discovery";
import { profile, projects } from "@/content/story";

export const dynamic = "force-static";
export function GET() {
  const { education, research } = d;
  const sections = [
    "# " + profile.name,
    profile.description,
    "[Portfolio](" + d.url + ") · [Résumé](" + d.resume + ") · Updated " + d.updated.slice(0,10),
    "## Education",
    "[" + education.name + "](" + education.url + ") · " + education.location,
    ...education.degrees.map(
      (degree) => degree.degree + " in " + education.programme + " (" + degree.period + "). " + degree.detail,
    ),
    "## Experience",
    ...d.experience.map(
      (job) =>
        "### " + job.role + " at [" + job.company + "](" + job.url + ") · " + job.period + "\n\n" + job.note,
    ),
    "## Research",
    "### [" + research.title + "](" + research.url + ") — " + research.fullTitle,
    research.role + ". " + research.status + ". " + research.summary + " " + research.result,
    "## Projects",
    ...projects.map((p, i) =>
      [
        "### [" + p.name + "](" + d.projects[i].caseStudy + ") · " + p.period,
        p.intro,
        ...p.notes.map(([title, body]) => "#### " + title + "\n\n" + body),
        p.stack,
        ...(p.url ? ["[Visit " + p.name + "](" + p.url + ")"] : []),
      ].join("\n\n"),
    ),
    ...d.otherProjects.map((p) => p.name + " (" + p.year + "). " + p.summary),
    "## Skills",
    ...Object.entries(d.skills).map(([key, list]) => "**" + key + "** — " + list),
    "## Community",
    "[Amrita ACM](" + d.community.url + ") · " + d.community.summary,
    "## Writing",
    ...d.writing.map((p) => "[" + p.title + "](" + p.url + ") · " + p.published + "\n\n" + p.description),
    "## Questions",
    ...d.questions.map((q) => "### [" + q.question + "](" + q.url + ")\n\n" + q.answer),
    "## Contact",
    profile.email,
    ...d.person.sameAs,
  ];
  return new Response(sections.join("\n\n") + "\n", {
    headers: { ...discoveryHeaders, "Content-Type": "text/plain; charset=utf-8" },
  });
}
