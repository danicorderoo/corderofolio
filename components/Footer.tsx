"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, MessageCircle, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/content";
import { Confetti } from "./memphis/Confetti";
import { SectionCut } from "./memphis/SectionCut";

const navLinks = [
  { href: "#home", key: "home" as const },
  { href: "#skills", key: "skills" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#services", key: "services" as const },
  { href: "#blog", key: "blog" as const },
  { href: "#contact", key: "contact" as const },
];

const socials = [
  {
    icon: Github,
    href: "https://github.com/danicorderoo",
    label: "GitHub",
    hover: "hover:border-ink hover:bg-accent-yellow hover:text-ink",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/dcordero-ing",
    label: "LinkedIn",
    hover: "hover:border-ink hover:bg-accent-purple hover:text-ink",
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/5491138440476",
    label: "WhatsApp",
    hover: "hover:border-ink hover:bg-accent-teal hover:text-ink",
  },
  {
    icon: Mail,
    href: "mailto:soydcordero@gmail.com",
    label: "Email",
    hover: "hover:border-ink hover:bg-accent-pink hover:text-ink",
  },
];

export function Footer() {
  const { lang } = useLanguage();
  const home = usePathname() === "/";
  const base = home ? "" : "/";
  // Se lee al montar: el HTML estático traería el año de publicación.
  const [year, setYear] = useState<number>();

  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative bg-ink pt-20 sm:pt-28">
      {/* El corte lleva el color de lo que hay arriba: Contacto o el artículo. */}
      <SectionCut shape="diagonal" className={home ? "text-cream" : "text-bg"} />
      <Confetti variant="footer" />

      <div className="container-app relative z-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-y-10 lg:grid-cols-[1.7fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Link href={`${base}#home`} className="flex items-center gap-3">
              <span className="grid h-10 w-10 -rotate-3 place-items-center border-2 border-ink bg-accent-yellow font-display text-sm text-ink shadow-hard-sm">
                DC
              </span>
              <span className="font-display text-base uppercase">
                Daniel Cordero
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-cream-dim sm:mt-5">
              {t.footer.tagline[lang]}
            </p>
            <span className="sticker mt-5 -rotate-1 bg-accent-teal sm:mt-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-yellow opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-yellow" />
              </span>
              {t.footer.badge[lang]}
            </span>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cream/60 sm:mb-4">
              {t.footer.navTitle[lang]}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`${base}${link.href}`}
                    className="text-sm text-cream/70 transition-colors hover:text-accent-pink"
                  >
                    {t.nav[link.key][lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cream/60 sm:mb-4">
              {t.footer.socialTitle[lang]}
            </h3>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`grid h-10 w-10 place-items-center border-2 border-cream/40 text-cream/70 transition-all hover:-rotate-3 ${social.hover}`}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Back to top */}
        <div className="mt-8 sm:mt-10">
          <a
            href={home ? "#home" : "#top"}
            className="text-sm text-cream/70 transition-colors hover:text-accent-pink"
          >
            {t.footer.backToTop[lang]}
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-2 border-t-2 border-cream/15 pt-5 text-xs text-cream/60 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-6">
          <p>
            © {year && `${year} `}Daniel Cordero. {t.footer.rights[lang]}
          </p>
          <p>{t.footer.built[lang]}</p>
        </div>
      </div>

      {/* Giant wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-4 select-none overflow-hidden pl-3 sm:mt-6 sm:pl-5"
      >
        <span className="text-outline block translate-y-[14%] whitespace-nowrap text-left font-display text-[15vw] uppercase leading-[0.8] tracking-tight sm:translate-y-[16%] sm:text-[18vw] lg:text-[14vw]">
          Daniel C.
        </span>
      </div>
    </footer>
  );
}
