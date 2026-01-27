import { useLanguage as useLanguageContext } from '../contexts/useLanguage';

export function useLanguage() {
  const { language, toggleLanguage } = useLanguageContext();

  return { 
    lang: language, 
    toggleLang: toggleLanguage 
  };
}

