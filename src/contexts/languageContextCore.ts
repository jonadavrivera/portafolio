import { createContext } from 'react';
import type { ReactElement } from 'react';
import type { Language } from './LanguageContextTypes';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
  tHtml: (key: string) => ReactElement | string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
