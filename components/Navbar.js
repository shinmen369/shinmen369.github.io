import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import site from "@/data/site.json";
import Logo from "./Logo";
import SearchOverlay from "./SearchOverlay";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/treks", label: "Treks" },
  { href: "/blogs", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  // Detect platform for the search shortcut hint (avoids hydration mismatch)
  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || ""));
  }, []);

  // Solid background once the page leaves the top (hero area)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [router.asPath]);

  // Lock body scroll while an overlay is open
  useEffect(() => {
    const locked = menuOpen || searchOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  // Shortcuts: ⌘K / Ctrl+K or "/" opens search, Esc closes the menu
  useEffect(() => {
    const onKey = (e) => {
      const target = e.target;
      const tag = (target?.tagName || "").toLowerCase();
      const typing =
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen(true);
      }
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href) =>
    href === "/" ? router.pathname === "/" : router.pathname.startsWith(href);

  const headerClass = menuOpen
    ? "border-transparent bg-forest text-paper"
    : scrolled
      ? "border-sand bg-paper/90 text-ink shadow-[0_10px_30px_-24px_rgba(18,22,15,0.8)] backdrop-blur-md"
      : "border-transparent bg-transparent text-paper";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${headerClass}`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Logo onNavigate={() => setMenuOpen(false)} />

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative px-3 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-saffron after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  isActive(link.href)
                    ? "after:scale-x-100 " +
                      (scrolled && !menuOpen
                        ? "text-rust"
                        : "text-saffron")
                    : scrolled && !menuOpen
                      ? "text-ink/75 hover:text-rust"
                      : "text-paper/85 hover:text-saffron"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Search trigger */}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search (keyboard shortcut: Ctrl or Cmd + K)"
              className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                scrolled || menuOpen
                  ? "border-ink/15 text-ink/75 hover:border-ink hover:text-ink"
                  : "border-white/30 text-paper/85 hover:border-white hover:text-white"
              }`}
            >
              <Search size={15} />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden rounded border border-current px-1.5 py-0.5 text-[0.6rem] font-medium opacity-60 md:inline">
                {isMac ? "⌘K" : "Ctrl K"}
              </kbd>
            </button>

            <Link
              href="/contact"
              className="btn-primary hidden py-2.5 pl-5 pr-4 text-xs xl:inline-flex"
            >
              Plan your trek
              <ArrowUpRight size={15} />
            </Link>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                scrolled || menuOpen
                  ? "border-ink/15 text-ink"
                  : "border-white/30 text-paper"
              }`}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-forest pb-16 pt-24 text-paper lg:hidden">
          <nav
            aria-label="Mobile"
            className="container-x flex flex-col divide-y divide-white/10"
          >
            {LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className="fade-up flex items-center justify-between py-4 font-display text-2xl font-medium"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {link.label}
                <ArrowUpRight size={20} className="text-saffron" />
              </Link>
            ))}
          </nav>

          <div className="container-x mt-8 space-y-6">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="btn-ghost-light w-full"
            >
              <Search size={16} />
              Search treks & stories
            </button>

            <div className="text-sm text-paper/60">
              <p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="hover:text-saffron"
                >
                  {site.contact.email}
                </a>
              </p>
              <p className="mt-1">
                <a
                  href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-saffron"
                >
                  {site.contact.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
