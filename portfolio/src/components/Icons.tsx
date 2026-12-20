import Link from "next/link";
export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={down ? "M12 4v16m-7-7 7 7 7-7" : "M5 19 19 5M6 5h13v13"} />
    </svg>
  );
}
// The lower stroke doubles as the crossbar of the A and a tilted orbit.
export function Monogram() {
  return (
    <svg className="monogram" aria-hidden="true" viewBox="0 0 56 48" width="46" height="40" fill="none">
      <path fill="currentColor" d="M5 43 25 4h7l7.1 15.3-7 4.1-4-9L15 43H5Zm29.3-14.9 7.1-4.3L51 43H40.8Z" />
      <path fill="#ff6e31" d="M1 36.6C13 36 37 25.5 50.7 10.5 43 24 21.7 38.5 5 40.8Z" />
      <circle cx="47" cy="10" r="4" fill="#ff6e31" />
    </svg>
  );
}
export function Brand() {
  return (
    <Link className="signature" href="/#top" aria-label="Adithya S Nair, home">
      <Monogram />
      Adithya
    </Link>
  );
}
