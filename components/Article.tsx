"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { t, article } from "@/lib/content";

export function Article() {
  const { lang } = useLanguage();

  return (
    <article className="section bg-bg !pt-32 sm:!pt-36">
      <div className="container-app">
        <div className="mx-auto max-w-2xl">
          <Link href="/#blog" className="sticker -rotate-1 bg-accent-teal">
            <ArrowLeft size={14} />
            {t.blog.back[lang]}
          </Link>

          <h1 className="section-title text-hard-shadow mt-8 break-words">
            {article.title[lang]}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-cream-dim sm:text-lg">
            {article.summary[lang]}
          </p>

          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="mt-10 sm:mt-12">
              <h2 className="font-display text-lg uppercase text-accent-yellow sm:text-xl">
                {section.title[lang]}
              </h2>
              <p className="mt-3 leading-relaxed text-cream">{section.body[lang]}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
