import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Always default to the new dark midnight-navy industrial engineering identity
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('bsa-industrial-theme');
    if (saved === 'dark' || saved === 'steel') {
      return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.classList.remove('light');
    if (theme === 'steel') {
      root.dataset.surface = 'steel';
    } else {
      root.dataset.surface = 'midnight';
    }
    localStorage.setItem('bsa-industrial-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'steel' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark: true }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
