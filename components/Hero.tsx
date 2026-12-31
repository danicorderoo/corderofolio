"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/content";
import { Confetti } from "./memphis/Confetti";
import { Cross, Squiggle, Triangle } from "./memphis/Shapes";

const statAccents = [
  { rotate: "-rotate-1", shadow: "shadow-hard-pink", text: "text-accent-pink" },
  { rotate: "rotate-1", shadow: "shadow-hard-yellow", text: "text-accent-yellow" },
  { rotate: "-rotate-2", shadow: "shadow-hard-teal", text: "text-accent-teal" },
];

export function Hero() {
  const { lang } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-0 items-center overflow-hidden bg-bg pb-14 pt-24 sm:min-h-screen sm:pb-16 sm:pt-32"
    >
      <Confetti variant="hero" />

      <div className="container-app relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticker -rotate-2 bg-accent-teal"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-yellow opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-yellow" />
            </span>
            {t.hero.badge[lang]}
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 font-mono text-sm uppercase tracking-[0.25em] text-accent-teal"
          >
            {"// "}
            {t.hero.role[lang]}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-3 font-display text-[2.75rem] uppercase leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            {t.hero.name.split(" ")[0]}{" "}
            <span className="text-hard-shadow text-accent-pink">
              {t.hero.name.split(" ")[1]}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-cream-dim sm:text-lg"
          >
            {t.hero.intro[lang]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a
              href="#contact"
              className="btn-hard group w-full bg-accent-pink sm:w-auto"
            >
              {t.hero.ctaPrimary[lang]}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#projects"
              className="btn-hard-outline w-full sm:w-auto"
            >
              {t.hero.ctaSecondary[lang]}
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 grid w-full max-w-md grid-cols-3 gap-4"
          >
            {t.hero.stats.map((stat, i) => {
              const accent = statAccents[i % statAccents.length];
              return (
                <div
                  key={stat.value}
                  className={`card-hard ${accent.rotate} ${accent.shadow} px-3 py-4 text-center transition-transform hover:rotate-0`}
                >
                  <div className={`font-display text-2xl sm:text-3xl ${accent.text}`}>
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] leading-tight text-cream-dim sm:text-xs">
                    {stat.label[lang]}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="animate-float">
            <div className="relative rotate-1 border-2 border-cream bg-ink p-5 font-mono text-sm shadow-hard-pink">
              <Cross
                className="absolute -right-4 -top-4 h-8 w-8 rotate-12"
                color="#FFD23F"
              />
              <Squiggle
                className="absolute -bottom-3 -left-6 h-5 w-20 -rotate-6"
                color="#9B5DE5"
              />
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-3 w-3 bg-accent-pink" />
                <span className="h-3 w-3 rounded-full bg-accent-yellow" />
                <Triangle className="h-3.5 w-3.5" color="#3DDAD7" />
              </div>
              <pre className="leading-relaxed text-cream/80">
                <span className="text-accent-pink">const</span>{" "}
                <span className="text-cream">developer</span> = {"{"}
                {"\n"}  name:{" "}
                <span className="text-accent-yellow">{'"Daniel Cordero"'}</span>,
                {"\n"}  role:{" "}
                <span className="text-accent-yellow">{'"Semi Senior Full-Stack"'}</span>,
                {"\n"}  stack: [<span className="text-accent-teal">{'"Next.js"'}</span>,{" "}
                <span className="text-accent-teal">{'"React Native"'}</span>,{" "}
                <span className="text-accent-teal">{'"NestJS"'}</span>],
                {"\n"}  shipping: [<span className="text-accent-teal">{'"Tildo"'}</span>,{" "}
                <span className="text-accent-teal">{'"MVPs"'}</span>],
                {"\n"}  available:{" "}
                <span className="text-accent-pink">true</span>,
                {"\n"}
                {"}"};
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
