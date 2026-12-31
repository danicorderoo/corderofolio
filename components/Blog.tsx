"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, article } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Confetti } from "./memphis/Confetti";
import { SectionCut } from "./memphis/SectionCut";

export function Blog() {
  const { lang } = useLanguage();

  return (
    <section id="blog" className="section bg-bg">
      <SectionCut shape="diagonal" className="text-accent-pink" />
      <Confetti variant="left" />

      <div className="container-app relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow -rotate-1 !bg-accent-teal">
            {t.blog.eyebrow[lang]}
          </span>
          <h2 className="section-title">{t.blog.title[lang]}</h2>
          <p className="mt-4 text-sm text-cream-dim sm:text-base">
            {t.blog.subtitle[lang]}
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-2xl sm:mt-14">
          <Link
            href={article.path}
            className="card-hard group block -rotate-1 p-6 transition-all duration-200 hover:rotate-0 active:scale-[0.98] sm:p-8"
            style={{ boxShadow: "6px 6px 0 0 #FFD23F" }}
          >
            <h3 className="font-display text-lg uppercase sm:text-xl">
              {article.title[lang]}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream-dim">
              {article.summary[lang]}
            </p>
            <span className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-yellow">
              {t.blog.read[lang]}
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
