import { useState } from "react";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import TrekCard from "@/components/TrekCard";
import CtaBand from "@/components/CtaBand";
import { getAllTreks } from "@/lib/content";

export async function getStaticProps() {
  return { props: { treks: getAllTreks() } };
}

export default function Treks({ treks }) {
  const [region, setRegion] = useState("All");

  const regions = ["All", ...new Set(treks.map((t) => t.frontmatter.region).filter(Boolean))];
  const filtered =
    region === "All" ? treks : treks.filter((t) => t.frontmatter.region === region);

  const dayCounts = treks
    .map((t) => parseInt(t.frontmatter.duration, 10))
    .filter(Boolean);
  const dayRange =
    dayCounts.length > 0
      ? `${Math.min(...dayCounts)}–${Math.max(...dayCounts)} days`
      : "";

  return (
    <>
      <Seo
        title="Treks & Itineraries"
        description="Guided trekking itineraries across Nepal — Everest Base Camp, Annapurna Circuit, Manaslu, Gokyo, Langtang and Poon Hill with day-by-day plans."
        path="/treks"
        image="/images/treks/annapurna.jpg"
      />

      <PageHeader
        eyebrow="Treks & itineraries"
        title="Routes worth every step"
        description="Day-by-day plans I actually walk — with honest distances, altitudes and acclimatization built in."
        image="/images/treks/annapurna.jpg"
      >
        <div className="mt-7 flex flex-wrap gap-6 text-sm text-paper/70">
          <span>
            <strong className="font-display text-lg text-saffron">
              {treks.length}
            </strong>{" "}
            itineraries
          </span>
          <span>
            <strong className="font-display text-lg text-saffron">
              {dayRange}
            </strong>{" "}
            per route
          </span>
          <span>
            <strong className="font-display text-lg text-saffron">
              Easy–Strenuous
            </strong>{" "}
            difficulty
          </span>
        </div>
      </PageHeader>

      <section className="container-x py-16 md:py-20">
        {/* Region filters */}
        <Reveal className="mb-10 flex flex-wrap items-center gap-2.5">
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              aria-pressed={region === r}
              className={`chip ${region === r ? "chip-active" : ""}`}
            >
              {r}
              <span className="ml-1 opacity-60">
                {r === "All"
                  ? treks.length
                  : treks.filter((t) => t.frontmatter.region === r).length}
              </span>
            </button>
          ))}
        </Reveal>

        <div
          key={region}
          className="fade-up grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((trek, i) => (
            <Reveal key={trek.slug} delay={(i % 3) * 90}>
              <TrekCard trek={trek} />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-stone">
            No itineraries in this region yet — try another filter.
          </p>
        )}
      </section>

      <CtaBand
        eyebrow="Can't find your route?"
        title="I build custom itineraries too"
        text="Upper Mustang, Kanchenjunga, Rafting + trek combos, photography trips — if it exists in Nepal, I can guide it."
      />
    </>
  );
}
