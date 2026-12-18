import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import site from "@/data/site.json";
import { LogoMark } from "./Logo";

const ICONS = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  twitter: FaTwitter,
  youtube: FaYoutube,
};

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Chandra" },
  { href: "/blogs", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/search", label: "Search" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-ink text-paper/70">
      <div className="container-x grid grid-cols-2 gap-10 py-16 md:grid-cols-12 md:gap-8">
        {/* Brand */}
        <div className="col-span-2 md:col-span-4">
          <div className="flex items-center gap-3 text-paper">
            <LogoMark className="h-10 w-10" />
            <div className="leading-none">
              <p className="font-display text-lg font-semibold">{site.name}</p>
              <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-saffron">
                {site.role}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{site.tagline}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/50">
            {site.description}
          </p>

          <div className="mt-6 flex gap-3">
            {site.socials.map((social) => {
              const Icon = ICONS[social.icon];
              if (!Icon) return null;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-paper/80 transition-all hover:-translate-y-1 hover:border-saffron hover:text-saffron"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Explore */}
        <div className="md:col-span-2">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-saffron">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-saffron"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Signature treks */}
        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-saffron">
            Signature treks
          </h3>
          <ul className="space-y-2.5 text-sm">
            {site.featuredTreks.map((trek) => (
              <li key={trek.slug}>
                <Link
                  href={`/treks/${trek.slug}`}
                  className="transition-colors hover:text-saffron"
                >
                  {trek.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/treks"
                className="font-semibold text-saffron hover:underline"
              >
                All itineraries →
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-2 md:col-span-3">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-saffron">
            Get in touch
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="flex items-start gap-2.5 transition-colors hover:text-saffron"
              >
                <Mail size={15} className="mt-0.5 shrink-0 text-saffron" />
                {site.contact.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-start gap-2.5 transition-colors hover:text-saffron"
              >
                <Phone size={15} className="mt-0.5 shrink-0 text-saffron" />
                {site.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0 text-saffron" />
              {site.location}
            </li>
          </ul>
          <Link href="/contact" className="btn-primary mt-6 !px-5 !py-2.5 text-xs">
            Plan a trek
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-5 text-xs text-paper/50 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-center">
            {site.motto || "Explore. Discover. Experience."} · Handcrafted in
            Kathmandu
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 transition-colors hover:border-saffron hover:text-saffron"
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
