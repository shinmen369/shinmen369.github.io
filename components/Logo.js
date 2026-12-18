import Link from "next/link";
import site from "@/data/site.json";

/** Mountain + sun brand mark */
export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1.5 33.5 L13.5 11 L20.5 23.5 L24.8 15.4 L38.5 33.5 Z"
        fill="currentColor"
      />
      <path
        d="M13.5 11 L17.2 17.8 L15.4 19.2 L11.8 16.6 Z"
        fill="#f7f4ed"
        opacity="0.85"
      />
      <circle cx="30.5" cy="8.5" r="4.2" fill="#e7a33c" />
    </svg>
  );
}

/** Full lockup: mark + name */
export default function Logo({ className = "", onNavigate }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label={`${site.name} — home`}
    >
      <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight">
          {site.name}
        </span>
        <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.28em] opacity-60">
          Trek Leader · Nepal
        </span>
      </span>
    </Link>
  );
}
