import Link from "next/link";
import { ArrowLeft, Compass, Map, Search } from "lucide-react";
import Seo from "@/components/Seo";
import site from "@/data/site.json";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="That trail seems to have washed out — find your way back."
        path="/404"
      />

      <section className="noise relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-forest px-5 pb-16 pt-36 text-paper">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-forest"
        />
        <div
          aria-hidden="true"
          className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-saffron/10 blur-3xl"
        />

        <div className="container-x relative max-w-xl text-center">
          <p className="font-display text-[7rem] font-semibold leading-none text-saffron md:text-[10rem]">
            404
          </p>
          <p className="eyebrow eyebrow-light mt-4 justify-center">
            Trail not found
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
            This path seems to have washed out
          </h1>
          <p className="mx-auto mt-4 max-w-md text-paper/70">
            The page you were looking for is not on the map anymore. Let&rsquo;s
            get you back to the trailhead.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              <ArrowLeft size={16} />
              Back home
            </Link>
            <Link href="/treks" className="btn-ghost-light">
              <Map size={16} />
              Browse treks
            </Link>
            <Link href="/search" className="btn-ghost-light">
              <Search size={16} />
              Search
            </Link>
          </div>

          <p className="mt-10 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.22em] text-paper/40">
            <Compass size={14} className="text-saffron" />
            {site.motto}
          </p>
        </div>
      </section>
    </>
  );
}
