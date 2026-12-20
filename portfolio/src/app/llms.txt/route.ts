import { college, experience, profile, projects, research, siteUrl } from "@/content/story";
import { posts } from "@/content/blog";

export const dynamic = "force-static";
export function GET() {
  return new Response(
    [
      "# " + profile.name,
      "> " + profile.description,
      "## Profile",
      "- [Portfolio](" + siteUrl + "/)",
      "- [Résumé](" + siteUrl + profile.resume + ")",
      ...college.degrees.map(
        (d) =>
          "- " +
          d.degree +
          " in " +
          college.programme +
          ", [" +
          college.name +
          "](" +
          college.url +
          ") (" +
          d.period +
          "). " +
          d.detail,
      ),
      ...experience.map(
        (row) =>
          "- " + row.role + ", " + "[" + row.company + "](" + row.url + ") (" + row.period + "). " + row.note,
      ),
      "## Projects",
      ...projects.map(
        (p) =>
          "- [" +
          p.name +
          "](" +
          siteUrl +
          "/work/" +
          p.slug +
          ") — " +
          p.summary +
          (p.url ? " [Live site](" + p.url + ")" : ""),
      ),
      "## Research",
      "- [SPARE](" +
        siteUrl +
        "/#research) — " +
        research.fullTitle +
        ". Co-author. " +
        research.status +
        ". " +
        research.summary +
        " " +
        research.result,
      "## Blog",
      "- [Field notes](" + siteUrl + "/blog)",
      ...posts.map((p) => "- [" + p.title + "](" + siteUrl + "/blog/" + p.slug + ")"),
      "## Contact",
      "- " + profile.email,
      "- [LinkedIn](" + profile.linkedin + ")",
      "- [GitHub](" + profile.github + ")",
      "- [Hugging Face](" + profile.huggingface + ")",
    ].join("\n\n") + "\n",
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
