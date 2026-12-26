import { StoryMotion } from "./StoryMotion";
import Image from "next/image";

const chapters = [
  {
    id: "home",
    label: "Kerala",
    place: "Kottayam → Amritapuri",
    title: "It started in Kerala.",
    body: "I’m from Kottayam and studied computer science at Amrita. I joined the ACM chapter as a student, stayed to mentor the AI Club, and eventually led a community of over 200 people.",
    link: "#community",
    action: "More about ACM",
  },
  {
    id: "imaging",
    label: "Medical AI",
    place: "Kottayam ↔ Montpellier",
    title: "From scans to reports.",
    body: "At Doctreen, I built pipelines for 10+ imaging modalities with a team in France. With SPARE, we explored whether a model trained on one GPU could draft a report from a single chest X-ray.",
    link: "#research",
    action: "Explore SPARE",
  },
  {
    id: "classroom",
    label: "Education",
    place: "Back at Amrita",
    title: "Both sides of the desk.",
    body: "I’m back at Amrita for my MTech. I’m also building VidyaPath for students preparing for their CBSE boards. When the tutor gives an answer, I want them to be able to find the passage it came from.",
    link: "/work/vidyapath",
    action: "See how VidyaPath works",
  },
];

export function Journey() {
  return (
    <section id="journey" className="journey" aria-label="My story" data-step="0">
      <div className="wrap journey-layout">
        <div className="stage">
          <div className="model">
            {chapters.map((chapter, i) => (
              <Image
                key={chapter.id}
                className="still"
                src={"/images/" + chapter.id + "-model.webp"}
                width={1000}
                height={850}
                sizes="(max-width:740px) 85vw, 50vw"
                alt=""
                data-index={i}
              />
            ))}
            <canvas className="miniature" aria-hidden="true" />
          </div>
          <nav className="stops" aria-label="Story chapters">
            {chapters.map((chapter, i) => (
              <a
                key={chapter.id}
                href={"#chapter-" + chapter.id}
                data-index={i}
                aria-current={i === 0 ? "step" : undefined}
              >
                <span>0{i + 1}</span> {chapter.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="chapters">
          {chapters.map((chapter) => (
            <article className="chapter" id={"chapter-" + chapter.id} key={chapter.id}>
              <Image
                className="chapter-still"
                src={"/images/" + chapter.id + "-model.webp"}
                width={1000}
                height={850}
                sizes="(max-width:740px) 85vw, 50vw"
                alt=""
              />
              <div>
                <p className="place">{chapter.place}</p>
                <h2>{chapter.title}</h2>
                <p>{chapter.body}</p>
                <a href={chapter.link} className="inline-link">
                  {chapter.action}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <StoryMotion />
    </section>
  );
}
