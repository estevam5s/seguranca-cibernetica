"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light" | "cyber" | "matrix";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("cyber");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("theme", theme);
      document.documentElement.className = theme;
      
      // Aplicar classes CSS personalizadas baseadas no tema
      const body = document.body;
      body.className = `theme-${theme}`;
      
      // Atualizar meta theme-color
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        const colors = {
          dark: "#0f172a",
          light: "#ffffff",
          cyber: "#0a0a0a",
          matrix: "#000000"
        };
        metaThemeColor.setAttribute("content", colors[theme]);
      }
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    const themes: Theme[] = ["cyber", "dark", "matrix", "light"];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
