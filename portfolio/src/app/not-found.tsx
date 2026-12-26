import Image from "next/image";
import Link from "next/link";
import { JournalFooter, JournalHeader } from "@/components/JournalChrome";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <>
      <JournalHeader />
      <main id="main" className="wrap block-space missing">
        <div>
          <small>Error 404</small>
          <h1>This page has drifted off.</h1>
          <p>The link may be old, or the address may have a typo. Everything I’ve published is still here.</p>
          <div className="actions">
            <Link className="button" href="/#work">
              See my work
            </Link>
            <Link className="inline-link" href="/blog">
              Read the journal
            </Link>
          </div>
        </div>
        <Image
          src="/images/home-model.webp"
          width={1000}
          height={850}
          sizes="(max-width:700px) 80vw, 45vw"
          loading="eager"
          alt=""
        />
      </main>
      <JournalFooter />
    </>
  );
}
