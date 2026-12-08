'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeId = 'sapphire' | 'emerald' | 'navy';

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'sapphire',
  setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>('sapphire');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme') as ThemeId | null;
      if (saved === 'sapphire' || saved === 'emerald' || saved === 'navy') {
        setThemeState(saved);
        document.documentElement.setAttribute('data-theme', saved);
      } else {
        document.documentElement.setAttribute('data-theme', 'sapphire');
      }
    } catch {
      document.documentElement.setAttribute('data-theme', 'sapphire');
    }
  }, []);

  const setTheme = (nextTheme: ThemeId) => {
    setThemeState(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      window.localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
