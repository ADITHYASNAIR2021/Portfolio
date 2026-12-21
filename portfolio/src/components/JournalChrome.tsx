import Link from "next/link";
import { profile } from "@/content/story";
import { Arrow, Brand } from "./Icons";
export { Navigation as JournalHeader } from "./Navigation";

export function JournalFooter() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-line">
          <div>
            <h2>Get in touch</h2>
            <a href={"mailto:" + profile.email}>
              {profile.email} <Arrow />
            </a>
          </div>
          <nav aria-label="Contact links">
            <a rel="me" href={profile.github}>
              GitHub <Arrow />
            </a>
            <a rel="me" href={profile.linkedin}>
              LinkedIn <Arrow />
            </a>
            <a rel="me" href={profile.huggingface}>
              Hugging Face <Arrow />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Résumé <Arrow />
            </a>
          </nav>
        </div>
        <div className="foot">
          <Brand />
          <span>Kottayam, Kerala · © 2026 Adithya S Nair</span>
          <Link href="/blog">Blog</Link>
          <a href="/sitemap.xml">Sitemap</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
