import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Leaf,
  ShieldCheck,
  Users,
} from "lucide-react";
import Slideshow from "@/components/Slideshow";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TrekCard from "@/components/TrekCard";
import BlogCard from "@/components/BlogCard";
import CtaBand from "@/components/CtaBand";
import slides from "@/data/sliderImages.json";
import site from "@/data/site.json";
import gallery from "@/data/gallery.json";
import { getAllBlogs, getAllTreks, getAbout } from "@/lib/content";

const SERVICE_ICONS = {
  badge: BadgeCheck,
  shield: ShieldCheck,
  leaf: Leaf,
  users: Users,
};

export async function getStaticProps() {
  return {
    props: {
      about: getAbout().frontmatter,
      treks: getAllTreks(),
      blogs: getAllBlogs().slice(0, 3),
    },
  };
}

export default function Home({ about, treks, blogs }) {
  const galleryPreview = gallery.slice(0, 5);

  return (
    <>
      <Seo
        title={null}
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.role,
          description: site.description,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kathmandu",
            addressCountry: "NP",
          },
          sameAs: site.socials.map((s) => s.url),
        }}
      />

      {/* ================= Hero ================= */}
      <Slideshow slides={slides}>
        <h1
          className="fade-up font-display text-4xl font-semibold leading-[1.03] sm:text-5xl lg:text-7xl"
          style={{ animationDelay: "80ms" }}
        >
          Walk the Himalaya with someone who calls it home.
        </h1>
        <p
          className="fade-up mt-6 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg"
          style={{ animationDelay: "220ms" }}
        >
          I&rsquo;m Chandra Thakuri — a government-certified trek leader with 25+
          years on Nepal&rsquo;s trails, from the Khumbu glacier to the medieval
          squares of the Kathmandu Valley.
        </p>
        <div
          className="fade-up mt-9 flex flex-wrap gap-4"
          style={{ animationDelay: "360ms" }}
        >
          <Link href="/treks" className="btn-primary">
            Explore the treks
            <ArrowRight size={16} />
          </Link>
          <Link href="/about" className="btn-ghost-light">
            Meet Chandra
          </Link>
        </div>
        <div
          className="fade-up mt-12 hidden items-center gap-4 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-paper/50 md:flex"
          style={{ animationDelay: "500ms" }}
        >
          <span className="h-px w-14 bg-paper/40" />
          Scroll to explore
        </div>
      </Slideshow>

      {/* ================= Stats ================= */}
      <section className="border-b border-sand bg-white py-8 md:py-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand bg-sand md:grid-cols-4">
            {site.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 80}
                className="bg-white px-4 py-8 text-center md:py-10"
              >
                <p className="font-display text-3xl font-semibold text-ink md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-stone">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= About teaser ================= */}
      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="relative md:col-span-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-5 translate-y-5 rounded-3xl border-2 border-saffron/70"
            />
            <div className="relative overflow-hidden rounded-3xl">
              <Image
                src={about.thumbnail}
                alt={site.name}
                width={640}
                height={800}
                sizes="(max-width: 768px) 90vw, 40vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-ink px-5 py-3 text-paper shadow-xl">
              <p className="font-display text-lg font-semibold text-saffron">
                Namaste 🙏
              </p>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-paper/60">
                {site.location}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-7">
            <p className="eyebrow mb-5">The guide</p>
            <h2 className="font-display text-3xl font-semibold leading-[1.1] md:text-[2.7rem]">
              Twenty-five years of mountains, stories and strangers who became
              friends.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone md:text-lg">
              {about.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {[
                "Government certified",
                "Born in Annapurna",
                "Eco-friendly travel",
                "Kathmandu based",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs font-semibold text-ink"
                >
                  {badge}
                </span>
              ))}
            </div>

            <Link href="/about" className="btn-dark mt-9">
              More about Chandra
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= Featured treks ================= */}
      <section className="border-y border-sand bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Signature itineraries"
            title="Treks I lead"
            description="Teahouse circuits, classic sunrise walks and remote passes — each one shaped around your pace, season and curiosity."
            action={{ href: "/treks", label: "All itineraries" }}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treks.map((trek, i) => (
              <Reveal key={trek.slug} delay={(i % 3) * 100}>
                <TrekCard trek={trek} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Why me ================= */}
      <section className="noise relative overflow-hidden bg-ink py-20 text-paper md:py-28">
        <div
          aria-hidden="true"
          className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-saffron/10 blur-3xl"
        />
        <div className="container-x relative">
          <SectionHeading
            light
            eyebrow="Why walk with me"
            title="A guide, not a travel brochure"
            description="I still carry my own pack on the trail. Here is what twenty-five years behind the wheel, on the boat and up the hill has taught me to never compromise on."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.services.map((service, i) => {
              const Icon = SERVICE_ICONS[service.icon] || BadgeCheck;
              return (
                <Reveal
                  key={service.title}
                  delay={i * 90}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-saffron/50 hover:bg-white/[0.07]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-saffron/15 text-saffron">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-paper">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-paper/60">
                    {service.text}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Journal ================= */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading
          eyebrow="From the journal"
          title="Stories from the trail"
          description="Notes on altitude, villages, wildlife and the small moments that never make the itinerary."
          action={{ href: "/blogs", label: "Read the journal" }}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 100}>
              <BlogCard post={post} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Gallery preview ================= */}
      <section className="border-t border-sand bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Through the lens"
            title="Moments along the way"
            action={{ href: "/gallery", label: "Open gallery" }}
          />

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {galleryPreview.map((photo, i) => (
              <Reveal
                key={photo.filename}
                delay={i * 70}
                className={`group relative overflow-hidden rounded-2xl ${
                  i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
                }`}
              >
                <Link
                  href="/gallery"
                  className="block h-full w-full"
                  aria-label={`Open gallery: ${photo.description}`}
                >
                  <Image
                    src={`/images/gallery/${photo.filename}`}
                    alt={photo.description}
                    fill
                    sizes={
                      i === 0
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-sm font-medium text-paper">
                      {photo.description}
                    </span>
                  </span>
                  {i === 0 && (
                    <span className="absolute right-4 top-4 rounded-full bg-saffron px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
                      View gallery
                    </span>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <CtaBand />
    </>
  );
}
