import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import site from "@/data/site.json";
import { getAllTreks } from "@/lib/content";

const SOCIAL_ICONS = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  twitter: FaTwitter,
  youtube: FaYoutube,
};

const STEPS = [
  {
    title: "You send a message",
    text: "Tell me your dates, group size and what kind of journey you're dreaming of.",
  },
  {
    title: "We shape the route",
    text: "I reply within 24 hours with a draft itinerary, honest advice and a clear price.",
  },
  {
    title: "We walk",
    text: "Permits, lodges, porters and transport — arranged. You just bring your boots.",
  },
];

export async function getStaticProps() {
  const treks = getAllTreks().map((t) => ({
    slug: t.slug,
    title: t.frontmatter.title,
  }));
  return { props: { treks } };
}

export default function Contact({ treks }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    interest: "",
    dates: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  // Prefill when arriving from a trek page (/contact?trek=…)
  useEffect(() => {
    if (!router.isReady) return;
    const trek = typeof router.query.trek === "string" ? router.query.trek : "";
    if (trek) {
      setForm((prev) => ({
        ...prev,
        interest: trek,
        message:
          prev.message ||
          `Hello Chandra,\n\nI'm interested in the ${trek}. Could you share availability, pricing and any advice for my fitness level?\n\nThank you!`,
      }));
    }
  }, [router.isReady, router.query.trek]);

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Trek enquiry: ${form.interest || "Custom itinerary"} — ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Trip of interest: ${form.interest || "Not sure yet"}`,
      `Preferred dates: ${form.dates || "Flexible"}`,
      "",
      "Message:",
      form.message,
    ].join("\n");

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Plan a trek with Chandra Thakuri — send a message for itineraries, prices and honest advice about walking in Nepal."
        path="/contact"
        image="/images/poonhill.jpg"
      />

      <PageHeader
        eyebrow="Get in touch"
        title="Let's plan your Nepal"
        description="Every trip starts with a conversation. Tell me what you're imagining — I answer every message personally within 24 hours."
        image="/images/poonhill.jpg"
      />

      <section className="container-x py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-14">
          {/* Left: channels + process */}
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">Reach me directly</p>
              <div className="space-y-3">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-sand bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-ink/25"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-rust transition-colors group-hover:bg-saffron group-hover:text-ink">
                    <Mail size={19} />
                  </span>
                  <span>
                    <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone">
                      Email
                    </span>
                    <span className="block text-sm font-semibold text-ink">
                      {site.contact.email}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="group flex items-center gap-4 rounded-2xl border border-sand bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-ink/25"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-rust transition-colors group-hover:bg-saffron group-hover:text-ink">
                    <Phone size={19} />
                  </span>
                  <span>
                    <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone">
                      Phone / WhatsApp
                    </span>
                    <span className="block text-sm font-semibold text-ink">
                      {site.contact.phone}
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-sand bg-white p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-rust">
                    <MapPin size={19} />
                  </span>
                  <span>
                    <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone">
                      Based in
                    </span>
                    <span className="block text-sm font-semibold text-ink">
                      {site.location}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-sand bg-white p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-rust">
                    <Clock size={19} />
                  </span>
                  <span>
                    <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone">
                      Response time
                    </span>
                    <span className="block text-sm font-semibold text-ink">
                      Within 24 hours, every time
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                {site.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon];
                  if (!Icon) return null;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/70 transition-all hover:-translate-y-1 hover:border-saffron hover:text-rust"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            {/* Process */}
            <Reveal delay={120} className="mt-10">
              <p className="eyebrow mb-6">What happens next</p>
              <ol className="space-y-5">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-saffron">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold text-ink">
                        {step.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-stone">
                        {step.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={80} className="md:col-span-7">
            <div className="rounded-3xl border border-sand bg-white p-6 shadow-[0_30px_60px_-40px_rgba(18,22,15,0.4)] md:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-saffron">
                  <MessageSquare size={20} />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">
                    Send a message
                  </h2>
                  <p className="text-sm text-stone">
                    Opens in your email app — no account needed.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-stone">
                      Your name *
                    </span>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Alex Gurung"
                      className="w-full rounded-xl border border-sand bg-paper px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-stone/60 focus:border-saffron focus:bg-white"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-stone">
                      Email *
                    </span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-sand bg-paper px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-stone/60 focus:border-saffron focus:bg-white"
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-stone">
                      Trip of interest
                    </span>
                    <select
                      value={form.interest}
                      onChange={update("interest")}
                      className="w-full appearance-none rounded-xl border border-sand bg-paper px-4 py-3 text-sm text-ink outline-none transition-all focus:border-saffron focus:bg-white"
                    >
                      <option value="">Not sure yet — help me choose</option>
                      {treks.map((trek) => (
                        <option key={trek.slug} value={trek.title}>
                          {trek.title}
                        </option>
                      ))}
                      <option value="Custom itinerary">Custom itinerary</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-stone">
                      Preferred dates
                    </span>
                    <input
                      type="text"
                      value={form.dates}
                      onChange={update("dates")}
                      placeholder="e.g. October 2026, flexible"
                      className="w-full rounded-xl border border-sand bg-paper px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-stone/60 focus:border-saffron focus:bg-white"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-stone">
                    Message *
                  </span>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Group size, fitness level, places you've dreamed of walking…"
                    className="w-full resize-y rounded-xl border border-sand bg-paper px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-stone/60 focus:border-saffron focus:bg-white"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" className="btn-primary">
                    Send message
                    <ArrowRight size={16} />
                  </button>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-sm font-medium text-stone underline decoration-saffron underline-offset-4 transition-colors hover:text-ink"
                  >
                    or email directly
                  </a>
                </div>

                {sent && (
                  <p className="flex items-start gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                    <Check size={16} className="mt-0.5 shrink-0" />
                    Your email app should be opening with the message ready to
                    send. If nothing happened, email{" "}
                    {site.contact.email} directly.
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
