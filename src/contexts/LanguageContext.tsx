import { useState, useEffect } from 'react';
import type { ReactNode, ReactElement } from 'react';
import esTranslations from '../i18n/es.json';
import enTranslations from '../i18n/en.json';
import { LanguageContext } from './languageContextCore';
import type { Language } from './LanguageContextTypes';

type Translations = typeof esTranslations;

const translations: Record<Language, Translations> = {
  es: esTranslations,
  en: enTranslations,
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('site-lang');
    return (saved as Language) || 'es';
  });

  useEffect(() => {
    localStorage.setItem('site-lang', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  // Función para obtener traducciones usando notación de punto (ej: "hero.greeting")
  const t = (key: string): string => {
    const keys = key.split('.');
    let value: unknown = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in (value as Record<string, unknown>)) {
        value = (value as Record<string, unknown>)[k];
      } else {
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
    }

    return typeof value === 'string' ? (value as string) : key;
  };

  // Función para obtener traducciones con soporte para HTML/React components
  // Soporta marcadores: <highlight>texto</highlight>, <tech>texto</tech>, <strong>texto</strong>
  const tHtml = (key: string): ReactElement | string => {
    const text = t(key);
    
    // Si no contiene marcadores, devolver como string
    if (!text.includes('<') || !text.includes('>')) {
      return text;
    }

    // Parsear el texto y convertir marcadores en componentes React
    const parts: (string | ReactElement)[] = [];
    let currentIndex = 0;
    const regex = /<(\w+)>(.*?)<\/\1>/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
      // Agregar texto antes del marcador
      if (match.index > currentIndex) {
        parts.push(text.substring(currentIndex, match.index));
      }

      const tagName = match[1];
      const content = match[2];

      // Crear componente según el tipo de marcador
      if (tagName === 'highlight' || tagName === 'tech') {
        parts.push(
          <span key={match.index} className="text-[#ff9800] font-semibold">
            {content}
          </span>
        );
      } else if (tagName === 'strong') {
        parts.push(
          <strong key={match.index}>
            {content}
          </strong>
        );
      } else {
        // Marcador desconocido, mantener como texto
        parts.push(match[0]);
      }

      currentIndex = regex.lastIndex;
    }

    // Agregar texto restante
    if (currentIndex < text.length) {
      parts.push(text.substring(currentIndex));
    }

    // Si solo hay un elemento, devolverlo directamente, sino envolver en fragment
    if (parts.length === 1) {
      return parts[0] as ReactElement | string;
    }

    return <>{parts}</>;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, tHtml }}>
      {children}
    </LanguageContext.Provider>
  );
}

// `useLanguage` hook moved to `src/contexts/useLanguage.ts` to keep this file exporting only components/providers.

