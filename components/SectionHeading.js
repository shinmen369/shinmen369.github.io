import Link from "next/link";
import Reveal from "./Reveal";
import { ArrowRight } from "lucide-react";

/** Section heading: eyebrow + display title + optional description & action link */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  light = false,
  className = "",
}) {
  return (
    <Reveal
      className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className={`eyebrow ${light ? "eyebrow-light" : ""} mb-4`}>
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-display text-3xl font-semibold leading-[1.08] md:text-[2.6rem] ${
            light ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 text-base leading-relaxed md:text-lg ${
              light ? "text-paper/70" : "text-stone"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className={`link-arrow shrink-0 ${light ? "!text-saffron hover:!text-paper" : ""}`}
        >
          {action.label}
          <ArrowRight size={16} />
        </Link>
      )}
    </Reveal>
  );
}
