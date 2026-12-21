import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className="focus-visible:outline-primary flex items-center gap-4 focus-visible:outline-2"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 transition-colors duration-300 ${light ? "text-on-primary" : "text-primary"}`}
      >
        <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M18 27C18 20 18 14 18 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M18 19C14 18.5 11.5 15.5 12 12C15 12.5 17.5 15 18 19Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M18 16C22 15.5 24.5 12.5 24 9C21 9.5 18.5 12 18 16Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="14" cy="22.5" r="1.5" fill="currentColor" />
        <circle cx="22" cy="21.5" r="1.5" fill="currentColor" />
      </svg>
      <span className="flex flex-col">
        <span
          className={`font-display text-title-lg leading-none transition-colors duration-300 ${light ? "text-on-primary" : "text-on-surface"}`}
        >
          Lost Acres
        </span>
        <span
          className={`font-body text-label-sm mt-1 font-bold uppercase transition-colors duration-300 ${light ? "text-on-primary/80" : "text-on-surface-variant"}`}
        >
          Vineyard + Mercato
        </span>
      </span>
    </Link>
  );
}
