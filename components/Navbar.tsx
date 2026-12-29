"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/content";

const links = [
  { href: "#home", key: "home" as const },
  { href: "#skills", key: "skills" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#services", key: "services" as const },
  { href: "#contact", key: "contact" as const },
];

export function Navbar() {
  const { lang, toggle } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav
        className={`container-app flex items-center justify-between transition-all duration-300 ${
          scrolled ? "border-2 border-cream bg-bg-soft px-5 py-3 shadow-hard-sm" : "px-1 py-1"
        }`}
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3 text-lg"
        >
          <span className="grid h-9 w-9 -rotate-3 place-items-center border-2 border-ink bg-accent-yellow font-display text-sm text-ink shadow-hard-sm transition-transform group-hover:rotate-3">
            DC
          </span>
          <span className="hidden font-display text-sm uppercase sm:inline">
            Daniel Cordero
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-bold uppercase text-cream/75 transition-all hover:-rotate-1 hover:bg-accent-pink hover:text-ink"
            >
              {t.nav[link.key][lang]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={t.nav.toggleLanguage[lang]}
            className="sticker bg-accent-teal transition-colors hover:bg-accent-yellow"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={false}
            className="grid h-9 w-9 place-items-center border-2 border-cream text-cream md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="container-app mt-2 md:hidden">
          <div className="flex flex-col gap-1 border-2 border-cream bg-bg-soft p-3 shadow-hard">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-bold uppercase text-cream/80 transition-colors hover:bg-accent-pink hover:text-ink"
              >
                {t.nav[link.key][lang]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
