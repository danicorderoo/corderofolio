"use client";

import { MessageCircle, Mail, Linkedin, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, contacts } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Confetti } from "./memphis/Confetti";
import { SectionCut } from "./memphis/SectionCut";

const icons = {
  "message-circle": MessageCircle,
  mail: Mail,
  linkedin: Linkedin,
};

export function Contact() {
  const { lang } = useLanguage();

  return (
    <section id="contact" className="section bg-cream">
      <SectionCut shape="diagonal" className="text-accent-pink" />
      <Confetti variant="center" />

      <div className="container-app relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow rotate-1 !bg-accent-orange">
            {t.contact.eyebrow[lang]}
          </span>
          <h2 className="section-title text-hard-shadow text-ink">
            {t.contact.title[lang]}
          </h2>
          <p className="mt-4 text-sm text-ink sm:text-base">
            {t.contact.subtitle[lang]}
          </p>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:mt-14 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((contact, i) => {
            const Icon = icons[contact.icon as keyof typeof icons];
            return (
              <Reveal key={contact.label} delay={i * 0.1}>
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`card-hard group flex h-full flex-col p-6 transition-all duration-200 hover:translate-x-[3px] hover:translate-y-[3px] hover:rotate-0 active:scale-[0.98] sm:p-7 ${
                    i % 2 ? "rotate-1" : "-rotate-1"
                  }`}
                  style={{ boxShadow: `6px 6px 0 0 ${contact.color}` }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="grid h-12 w-12 -rotate-3 place-items-center border-2 border-ink text-ink"
                      style={{ backgroundColor: contact.color }}
                    >
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-cream/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cream"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-base uppercase">
                    {contact.label}
                  </h3>
                  <p className="mt-1 break-words text-sm text-cream/80">
                    {contact.value}
                  </p>
                  <p className="mt-3 text-xs text-cream-dim">
                    {contact.note[lang]}
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
