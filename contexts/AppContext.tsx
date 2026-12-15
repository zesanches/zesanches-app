import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppContent } from '../types';
import { CONTENT_PT, CONTENT_EN } from '../constants';

type Language = 'pt' | 'en';
type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  toggleLanguage: () => void;
  theme: Theme;
  toggleTheme: () => void;
  content: AppContent;
}

const isLanguage = (value: string | null): value is Language => value === 'pt' || value === 'en';

// Order: ?lang= in the URL (shareable link), then the visitor's saved choice,
// then the browser language. Anyone whose browser isn't in Portuguese gets English.
const getInitialLanguage = (): Language => {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLanguage(fromUrl)) return fromUrl;

  const saved = localStorage.getItem('language');
  if (isLanguage(saved)) return saved;

  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return browserLanguages[0]?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;

    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'pt' ? 'en' : 'pt';
      localStorage.setItem('language', next);
      return next;
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const newTheme = prev === 'light' ? 'dark' : 'light';

      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('theme', newTheme);

      return newTheme;
    });
  };

  const content = language === 'pt' ? CONTENT_PT : CONTENT_EN;

  return (
    <AppContext.Provider value={{ language, toggleLanguage, theme, toggleTheme, content }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }

  return context;
};
