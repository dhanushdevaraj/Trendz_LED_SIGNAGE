import React, { createContext, useContext, useEffect, useState } from 'react';
import en from '../i18n/en.json';
import ta from '../i18n/ta.json';

const STORAGE_KEY = 'trendz_language';

const translations = { en, ta };

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const activeStrings = translations[language] || translations.en;
    document.documentElement.lang = language === 'ta' ? 'ta' : 'en';
    document.title = activeStrings.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', activeStrings.meta.description);
    }
  }, [language]);

  const t = translations[language] || translations.en;

  const value = {
    language,
    setLanguage,
    isTamil: language === 'ta',
    t,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
