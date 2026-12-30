"use client";

import {
  Layout,
  Server,
  Cloud,
  Boxes,
  Workflow,
  Activity,
  Rocket,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, services, principles } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Confetti } from "./memphis/Confetti";
import { SectionCut } from "./memphis/SectionCut";

const serviceIcons = {
  layout: Layout,
  server: Server,
  cloud: Cloud,
  rocket: Rocket,
};

const principleIcons = {
  boxes: Boxes,
  workflow: Workflow,
  cloud: Cloud,
  activity: Activity,
  sparkles: Sparkles,
};

export function Services() {
  const { lang } = useLanguage();

  return (
    <section id="services" className="section bg-accent-pink">
      <SectionCut shape="diagonal" className="text-bg-soft" />
      <Confetti variant="right" />

      <div className="container-app relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow -rotate-1 !bg-accent-teal">
            {t.servicesSection.eyebrow[lang]}
          </span>
          <h2 className="section-title text-ink">{t.servicesSection.title[lang]}</h2>
          <p className="mt-4 text-sm text-ink sm:text-base">
            {t.servicesSection.subtitle[lang]}
          </p>
        </Reveal>

        {/* Service cards */}
        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons];
            return (
              <Reveal key={service.title.en} delay={i * 0.1}>
                <div
                  className={`card-hard group h-full overflow-hidden p-6 pt-8 transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 active:scale-[0.98] sm:p-7 sm:pt-9 ${
                    i % 2 ? "rotate-[0.75deg]" : "-rotate-[0.75deg]"
                  }`}
                  style={{ boxShadow: `6px 6px 0 0 ${service.color}` }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ backgroundColor: service.color }}
                  />

                  <div
                    className="mb-5 grid h-12 w-12 -rotate-3 place-items-center border-2 border-ink text-ink"
                    style={{ backgroundColor: service.color }}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="font-display text-lg uppercase">
                    {service.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                    {service.desc[lang]}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border-2 border-cream/30 px-3 py-1 text-xs text-cream/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* "How I build" principles — lighter, supporting block */}
        <Reveal className="mt-16 sm:mt-20">
          <div className="mb-8 flex items-center gap-4">
            <span className="sticker rotate-1 bg-accent-purple">
              {t.approach.eyebrow[lang]}
            </span>
            <span
              className="divider-zig flex-1"
              style={{ "--zig-color": "#9B5DE5" } as React.CSSProperties}
            />
          </div>

          <div className="grid gap-x-8 gap-y-7 text-ink sm:grid-cols-2">
            {principles.map((principle, i) => {
              const Icon =
                principleIcons[principle.icon as keyof typeof principleIcons];
              return (
                <div key={principle.title.en} className="flex gap-4">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center border-2 border-ink text-ink ${
                      i % 2 ? "rotate-3" : "-rotate-3"
                    }`}
                    style={{ backgroundColor: principle.color }}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <h4 className="font-display text-sm uppercase">
                      {principle.title[lang]}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed">
                      {principle.desc[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
