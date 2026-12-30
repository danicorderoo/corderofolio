"use client";

import { useEffect, useRef, useState } from "react";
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

/** Marco de la tarjeta: borde, sombra, rotación y efectos al pasar el mouse o tocar. */
const frame =
  "card-hard group flex h-full flex-col transition-all duration-200 hover:translate-x-[3px] hover:translate-y-[3px] hover:rotate-0 active:scale-[0.98]";

function CopyButton({ value }: { value: string }) {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Sin API o con la copia rechazada, el botón sigue diciendo Copiar.
      return;
    }
    clearTimeout(timer.current);
    setCopied(true);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="absolute bottom-6 left-6 border-2 border-cream px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-cream transition-colors hover:bg-cream hover:text-ink sm:bottom-7 sm:left-7"
      >
        {copied ? t.contact.copied[lang] : t.contact.copy[lang]}
      </button>
      <span role="status" className="sr-only">
        {copied ? t.contact.copied[lang] : ""}
      </span>
    </>
  );
}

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
            const rotation = i % 2 ? "rotate-1" : "-rotate-1";
            const shadow = { boxShadow: `6px 6px 0 0 ${contact.color}` };
            const link = { href: contact.href, target: "_blank", rel: "noopener noreferrer" };
            const content = (
              <>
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
              </>
            );
            return (
              <Reveal key={contact.label} delay={i * 0.1}>
                {contact.icon === "mail" ? (
                  // El botón va al lado del enlace y no adentro; el enlace le reserva lugar abajo.
                  <div className={`${frame} ${rotation}`} style={shadow}>
                    <a {...link} className="flex flex-1 flex-col p-6 pb-[4.5rem] sm:p-7 sm:pb-[4.75rem]">
                      {content}
                    </a>
                    <CopyButton value={contact.value} />
                  </div>
                ) : (
                  <a {...link} className={`${frame} p-6 sm:p-7 ${rotation}`} style={shadow}>
                    {content}
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
