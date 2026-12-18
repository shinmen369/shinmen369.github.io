import Link from "next/link";
import Image from "next/image";
import { serialize } from "next-mdx-remote/serialize";
import { MDXRemote } from "next-mdx-remote";
import remarkGfm from "remark-gfm";
import {
  ArrowRight,
  Binoculars,
  Landmark,
  Mail,
  MapPin,
  Mountain,
  Waves,
} from "lucide-react";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import site from "@/data/site.json";
import { getAbout } from "@/lib/content";

export async function getStaticProps() {
  const { frontmatter, content } = getAbout();
  const mdxSource = await serialize(content, {
    mdxOptions: { remarkPlugins: [remarkGfm], format: "mdx" },
  });
  return { props: { frontmatter, mdxSource } };
}

const SERVICES = [
  {
    icon: Mountain,
    title: "Trekking",
    text: "Classic teahouse circuits and off-the-beaten-path routes, from two days to three weeks.",
  },
  {
    icon: Waves,
    title: "Rafting",
    text: "Day trips and multi-day river journeys on Nepal's friendliest and wildest whitewater.",
  },
  {
    icon: Landmark,
    title: "Cultural tours",
    text: "Durbar squares, living goddesses, festivals and village life across the Kathmandu Valley.",
  },
  {
    icon: Binoculars,
    title: "Wildlife safaris",
    text: "Jeep and walking safaris in Chitwan and Bardia for rhino, tiger and birdlife.",
  },
];

const FACTS = [
  { label: "Based in", value: site.location },
  { label: "Experience", value: "25+ years guiding" },
  { label: "License", value: "Government-certified" },
  { label: "Languages", value: "Nepali & English" },
];

export default function About({ frontmatter, mdxSource }) {
  return (
    <>
      <Seo
        title="About"
        description={frontmatter.excerpt}
        path="/about"
        image={frontmatter.thumbnail}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.role,
          description: frontmatter.excerpt,
          image: frontmatter.thumbnail,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kathmandu",
            addressCountry: "NP",
          },
        }}
      />

      <PageHeader
        eyebrow="About"
        title="The guide behind the trail"
        description="From trekking porter in the Annapurna hills to government-certified leader — twenty-five years of walking with people from everywhere."
        image="/images/himalayas.jpg"
      />

      {/* Bio + sticky facts */}
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          {/* Sidebar */}
          <aside className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal className="overflow-hidden rounded-3xl border border-sand bg-white">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={frontmatter.thumbnail}
                    alt={site.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-display text-xl font-semibold">
                    {site.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                    {site.role}
                  </p>

                  <dl className="mt-5 space-y-3 border-t border-sand pt-5 text-sm">
                    {FACTS.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-stone">{fact.label}</dt>
                        <dd className="text-right font-medium text-ink">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link href="/contact" className="btn-primary w-full">
                      Plan a trek
                      <ArrowRight size={15} />
                    </Link>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="btn-ghost w-full"
                    >
                      <Mail size={15} />
                      Email me
                    </a>
                  </div>
                </div>
              </Reveal>

              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-stone">
                <MapPin size={13} className="text-saffron" />
                Replies within 24 hours
              </p>
            </div>
          </aside>

          {/* Article */}
          <Reveal className="md:col-span-8">
            <article className="mdx-prose">
              <MDXRemote {...mdxSource} />
            </article>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-sand bg-white py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What I can arrange"
            title="More than a trail"
            description="Anything a trip to Nepal needs — permit to porter, flight to festival — I can put it together."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal
                  key={service.title}
                  delay={i * 80}
                  className="card p-6 transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(18,22,15,0.3)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron/15 text-rust">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {service.text}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-semibold text-ink">Also arranged:</span>
            {[
              "Hotel bookings",
              "Car, jeep & bus rentals",
              "Domestic flights",
              "Porters & logistics",
              "Custom tours anywhere in Nepal",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-ink/10 bg-paper px-4 py-1.5 text-xs font-medium text-stone"
              >
                {item}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Let's talk"
        title="Tell me your dream trip"
        text="Solo, family, school group or expedition — send me a message and we'll shape the route together."
      />
    </>
  );
}
