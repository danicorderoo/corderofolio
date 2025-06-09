"use client";

import { Translations } from "i18n";
import esTranslations from "../../public/locales/es/common.json";
import enTranslations from "../../public/locales/en/common.json";
import { useLanguage } from "@/context/LanguageContext";

export type Language = "en" | "es";

const translationsMap: Record<Language, Translations["es"]> = {
  es: esTranslations,
  en: enTranslations,
};

export function useTranslation() {
  const { lang } = useLanguage();

  return {
    t: translationsMap[lang],
  };
}
