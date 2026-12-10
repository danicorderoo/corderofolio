"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, projects } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Confetti } from "./memphis/Confetti";

export function Projects() {
  const { lang } = useLanguage();
  const [active, setActive] = useState(0);
  const project = projects[active];
  const host = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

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

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-12 lg:gap-12">
            {/* Selector: lista numerada tipo "playlist" */}
            <div
              role="tablist"
              aria-orientation="vertical"
              className="flex flex-col gap-4 lg:col-span-4"
            >
              {projects.map((p, i) => {
                const on = i === active;
                return (
                  <button
                    key={p.title}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`group flex items-center gap-4 border-2 border-cream px-4 py-3 text-left transition-all duration-200 sm:px-5 sm:py-4 ${
                      on
                        ? "-translate-x-1 -translate-y-1 text-ink"
                        : "bg-bg-card text-cream hover:-translate-x-0.5 hover:-translate-y-0.5"
                    }`}
                    style={
                      on
                        ? {
                            backgroundColor: p.accent,
                            boxShadow: "6px 6px 0 0 #F7EFE0",
                          }
                        : undefined
                    }
                  >
                    <span
                      className="font-display text-2xl leading-none sm:text-3xl"
                      style={on ? undefined : { color: p.accent }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-lg uppercase leading-tight sm:text-xl">
                        {p.title}
                      </span>
                      <span
                        className={`block truncate text-xs ${
                          on ? "text-ink/70" : "text-cream-dim"
                        }`}
                      >
                        {p.tagline[lang]}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={20}
                      className={`shrink-0 transition-transform duration-200 ${
                        on ? "rotate-45" : "opacity-40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Ventana de navegador con el proyecto activo */}
            <div className="lg:col-span-8">
              <div
                className="border-2 border-cream bg-bg-card transition-[box-shadow] duration-300"
                style={{ boxShadow: `10px 10px 0 0 ${project.accent}` }}
              >
                <div className="flex items-center gap-3 border-b-2 border-cream bg-bg-soft px-4 py-2.5">
                  <span className="flex gap-1.5">
                    <i className="block h-3 w-3 rounded-full bg-accent-pink" />
                    <i className="block h-3 w-3 rounded-full bg-accent-yellow" />
                    <i className="block h-3 w-3 rounded-full bg-accent-teal" />
                  </span>
                  <span className="min-w-0 flex-1 truncate border-2 border-cream/30 px-3 py-0.5 font-mono text-xs text-cream-dim">
                    {host}
                  </span>
                </div>

                <div className="relative aspect-[2/1] overflow-hidden border-b-2 border-cream">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={project.title}
                      className="absolute inset-0"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} — ${project.tagline[lang]}`}
                        fill
                        sizes="(min-width: 1024px) 66vw, 100vw"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.title}
                    className="p-6 sm:p-8"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span
                      className="sticker -rotate-2"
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

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border-2 border-cream/30 px-3 py-1 text-xs text-cream/80"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-hard"
                        style={{ backgroundColor: project.accent }}
                      >
                        {t.projects.visit[lang]}
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
