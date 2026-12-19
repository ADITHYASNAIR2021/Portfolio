import Link from "next/link";
import { JournalHeader } from "@/components/JournalChrome";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <>
      <JournalHeader />
      <main id="main" className="wrap block-space missing">
        <p>Error 404</p>
        <h1>Page not found</h1>
        <Link className="button" href="/#work">
          Back to my work
        </Link>
      </main>
    </>
  );
}
