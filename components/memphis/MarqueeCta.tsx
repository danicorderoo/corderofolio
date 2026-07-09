"use client";

import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/content";
import { Marquee } from "./Marquee";

export function MarqueeCta() {
  const { lang } = useLanguage();

  return (
    <Marquee
      items={t.marqueeCta[lang]}
      bgClass="bg-accent-teal"
      slow
      rotate="rotate-1"
    />
  );
}
