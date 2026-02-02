"use client";

import React, { createContext, useState, ReactNode, useMemo, useCallback } from 'react';

export type Language = 'en' | 'it';

type Translatable = string | { [key in Language]?: string };

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (content: Translatable) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = useCallback((content: Translatable): string => {
    if (typeof content === 'string') {
      return content;
    }
    if (content && typeof content === 'object') {
      return content[language] || content['en'] || '';
    }
    return '';
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t
  }), [language, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
