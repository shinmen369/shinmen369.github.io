import Link from "next/link";
import Reveal from "./Reveal";

/** Dark conversion band used at the bottom of key pages */
export default function CtaBand({
  eyebrow = "Plan your trek",
  title = "Ready to walk the Himalaya?",
  text = "Tell me what kind of journey you have in mind — a classic teahouse trek, a cultural circuit or a family adventure — and I'll shape an itinerary around your pace.",
}) {
  return (
    <section className="noise relative overflow-hidden bg-forest text-paper">
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-saffron/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-saffron/5 blur-3xl"
      />

      <div className="container-x relative flex flex-col items-start gap-10 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <Reveal className="max-w-2xl">
          <p className="eyebrow eyebrow-light mb-4">{eyebrow}</p>
          <h2 className="font-display text-3xl font-semibold leading-[1.1] md:text-[2.6rem]">
            {title}
          </h2>
          <p className="mt-4 text-paper/70">{text}</p>
        </Reveal>

        <Reveal delay={120} className="flex shrink-0 flex-wrap gap-4">
          <Link href="/contact" className="btn-primary">
            Get in touch
          </Link>
          <Link href="/treks" className="btn-ghost-light">
            Browse treks
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
