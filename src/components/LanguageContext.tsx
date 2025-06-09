// contexts/LanguageContext.tsx
'use client';

import { createContext, useState, useEffect, ReactNode } from 'react';

type Language = 'es' | 'en';

interface TranslationData {
    [key: string]: TranslationKeys;
}

interface LanguageContextType {
    translations: TranslationData;
    language: Language;
    setLanguage: (lang: Language) => void;
}

// Valor inicial con tipos correctos
export const LanguageContext = createContext<LanguageContextType>({
    translations: {},
    language: 'es',
    setLanguage: () => { },
});

interface LanguageProviderProps {
    children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
    const [language, setLanguage] = useState<Language>('es');
    const [translations, setTranslations] = useState<TranslationData>({});

    useEffect(() => {
        const loadTranslations = async () => {
            try {
                const response = await fetch(`/locales/${language}.json`);
                const data = await response.json();
                setTranslations(data);
            } catch (err) {
                console.error('Error loading translations:', err);
                // Opcional: cargar traducciones por defecto en caso de error
            }
        };

        loadTranslations();
    }, [language]);

    return (
        <LanguageContext.Provider value={{ translations, language, setLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}