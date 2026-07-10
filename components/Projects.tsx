"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, projects } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Confetti } from "./memphis/Confetti";

export function Projects() {
  const { lang } = useLanguage();

  return (
    <section id="projects" className="section">
      <Confetti variant="left" />

      <div className="container-app relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow rotate-1 !bg-accent-pink">
            {t.projects.eyebrow[lang]}
          </span>
          <h2 className="section-title">{t.projects.title[lang]}</h2>
          <p className="mt-4 text-sm text-cream-dim sm:text-base">
            {t.projects.subtitle[lang]}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-2 lg:gap-14">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${t.projects.visit[lang]}`}
                className={`group relative flex h-full flex-col border-2 border-cream bg-bg-card p-7 transition-transform duration-300 hover:rotate-0 sm:p-9 ${
                  i % 2 === 1 ? "rotate-1" : "-rotate-1"
                }`}
                style={{ boxShadow: `10px 10px 0 0 ${project.accent}` }}
              >
                <div className="relative -mx-7 -mt-7 aspect-[2/1] overflow-hidden border-b-2 border-cream sm:-mx-9 sm:-mt-9">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.tagline[lang]}`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span
                  className="sticker relative z-10 -mt-3.5 -rotate-2 self-start"
                  style={{ backgroundColor: project.accent }}
                >
                  {project.tagline[lang]}
                </span>
                <h3 className="mt-4 font-display text-3xl uppercase sm:text-4xl">
                  {project.title}
                </h3>

                <ul className="mt-5 space-y-3">
                  {project.highlights.map((h) => (
                    <li
                      key={h.en}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-cream/80 sm:text-base"
                    >
                      <Check
                        size={18}
                        className="mt-0.5 shrink-0"
                        style={{ color: project.accent }}
                      />
                      <span>{h[lang]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border-2 border-cream/30 px-3 py-1 text-xs text-cream/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <span
                  className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-bold uppercase text-cream group-hover:underline group-hover:decoration-4 group-hover:underline-offset-4"
                  style={{ textDecorationColor: project.accent }}
                >
                  {t.projects.visit[lang]}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
