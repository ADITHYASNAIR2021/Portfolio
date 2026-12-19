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
export function Brand() {
  return (
    <Link className="signature" href="/#top" aria-label="Adithya S Nair, home">
      <svg
        aria-hidden="true"
        width="42"
        height="38"
        viewBox="0 0 48 40"
        fill="none"
        strokeLinecap="round"
        strokeWidth="2.5"
      >
        <path fill="#e96d30" d="M10 24a14 14 0 0 1 28 0Z" />
        <path stroke="#ce501d" d="M24 2v4M9 8l3 3M39 8l-3 3M2 20l4 1M46 20l-4 1" />
        <path stroke="currentColor" d="M3 28q6-4 14 0t14 0 14 0M10 34q5-2 11 1t16-1" />
      </svg>
      Adithya
    </Link>
  );
}
