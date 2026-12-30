"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, projects } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Confetti } from "./memphis/Confetti";
import { SectionCut } from "./memphis/SectionCut";

// Los 5 proyectos quedan superpuestos en la misma celda: el más largo define el alto.
const stack = "grid grid-cols-[minmax(0,1fr)]";
const layer =
  "[grid-area:1/1] transition-[opacity,transform] duration-200 motion-reduce:transition-none";

/** Oculta un proyecto no elegido, también para el teclado y los lectores de pantalla. */
// React 18 escribe `inert=""` tal cual; los tipos de Next lo declaran booleano.
const hidden = (on: boolean) =>
  on ? {} : { inert: "" as unknown as boolean, "aria-hidden": true };

export function Projects() {
  const { lang } = useLanguage();
  const [active, setActive] = useState(0);
  const project = projects[active];

  // Capturas que ya cargaron (o fallaron). Hasta entonces se sigue viendo la anterior.
  const [ready, setReady] = useState<Record<number, boolean>>({});
  const [shown, setShown] = useState(0);
  if (ready[active] && shown !== active) setShown(active);
  // Estables entre renders: si `onError` cambia, next/image vuelve a pedir la captura.
  const markReady = useMemo(
    () =>
      projects.map(
        (_, i) => () => setReady((r) => (r[i] ? r : { ...r, [i]: true })),
      ),
    [],
  );

  return (
    <section id="projects" className="section bg-bg-soft">
      <SectionCut shape="diagonal" className="text-accent-orange" />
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
                  <span
                    className={`${stack} min-w-0 flex-1 border-2 border-cream/30 px-3 py-0.5 font-mono text-xs text-cream-dim`}
                  >
                    {projects.map((p, i) => (
                      <span
                        key={p.title}
                        className={`${layer} truncate ${
                          i === active ? "opacity-100" : "opacity-0"
                        }`}
                        {...hidden(i === active)}
                      >
                        {p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </span>
                    ))}
                  </span>
                </div>

                <div className="relative aspect-[2/1] overflow-hidden border-b-2 border-cream">
                  {projects.map((p, i) => (
                    <div
                      key={p.title}
                      // La nueva entra por encima ; la anterior se oculta recién cuando terminó.
                      className={`absolute inset-0 transition-[opacity,transform] ease-out motion-reduce:transition-none ${
                        i === shown
                          ? "z-10 translate-x-0 opacity-100 duration-300"
                          : "translate-x-10 opacity-0 delay-300 duration-0"
                      }`}
                      aria-hidden={i !== shown}
                    >
                      <Image
                        src={p.image}
                        alt={`${p.title} — ${p.tagline[lang]}`}
                        fill
                        sizes="(min-width: 1024px) 66vw, 100vw"
                        className="object-cover object-top"
                        onLoad={markReady[i]}
                        onError={markReady[i]}
                      />
                    </div>
                  ))}
                </div>

                <div className={stack}>
                  {projects.map((p, i) => (
                    <div
                      key={p.title}
                      className={`${layer} p-6 sm:p-8 ${
                        i === active
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      }`}
                      {...hidden(i === active)}
                    >
                      <span
                        className="sticker -rotate-2"
                        style={{ backgroundColor: p.accent }}
                      >
                        {p.tagline[lang]}
                      </span>
                      <h3 className="mt-4 font-display text-3xl uppercase sm:text-4xl">
                        {p.title}
                      </h3>

                      <ul className="mt-5 space-y-3">
                        {p.highlights.map((h) => (
                          <li
                            key={h.en}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-cream/80 sm:text-base"
                          >
                            <Check
                              size={18}
                              className="mt-0.5 shrink-0"
                              style={{ color: p.accent }}
                            />
                            <span>{h[lang]}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {p.stack.map((s) => (
                            <span
                              key={s}
                              className="rounded-full border-2 border-cream/30 px-3 py-1 text-xs text-cream/80"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-hard"
                          style={{ backgroundColor: p.accent }}
                        >
                          {t.projects.visit[lang]}
                          <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
