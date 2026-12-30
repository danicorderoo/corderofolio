"use client";

import {
  Layout,
  Server,
  Cloud,
  Database,
  Settings,
  Boxes,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, skillGroups } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Confetti } from "./memphis/Confetti";
import { SectionCut } from "./memphis/SectionCut";

const icons = {
  layout: Layout,
  server: Server,
  cloud: Cloud,
  database: Database,
  settings: Settings,
  boxes: Boxes,
  sparkles: Sparkles,
};

export function Skills() {
  const { lang } = useLanguage();

  return (
    <section id="skills" className="section bg-accent-orange">
      <SectionCut shape="step" className="text-bg" />
      <Confetti variant="center" />

      <div className="container-app relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow -rotate-2">{t.skills.eyebrow[lang]}</span>
          <h2 className="section-title text-ink">{t.skills.title[lang]}</h2>
          <p className="mt-4 text-sm text-ink sm:text-base">
            {t.skills.subtitle[lang]}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon as keyof typeof icons];
            return (
              <Reveal key={group.title.en} delay={(i % 3) * 0.08}>
                <div
                  className={`card-hard group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:rotate-0 active:scale-[0.98] ${
                    i % 2 ? "rotate-[0.75deg]" : "-rotate-[0.75deg]"
                  }`}
                  style={{ boxShadow: `6px 6px 0 0 ${group.color}` }}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="grid h-11 w-11 shrink-0 -rotate-3 place-items-center border-2 border-ink text-ink"
                      style={{ backgroundColor: group.color }}
                    >
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display text-base uppercase">
                      {group.title[lang]}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border-2 border-cream/30 px-3 py-1 text-sm text-cream/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
