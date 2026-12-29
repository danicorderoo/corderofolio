"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "./content";

type LanguageContextValue = {
  lang: Lang;
  toggle: () => void;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const stored = window.localStorage.getItem("lang") as Lang | null;
    if (stored === "es" || stored === "en") {
      setLang(stored);
    } else if (navigator.language.toLowerCase().startsWith("en")) {
      setLang("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Se guarda solo al elegir: hacerlo al montar pisaría el idioma guardado.
  const chooseLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem("lang", next);
  };

  const toggle = () => chooseLang(lang === "es" ? "en" : "es");

  return (
    <LanguageContext.Provider value={{ lang, toggle, setLang: chooseLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
