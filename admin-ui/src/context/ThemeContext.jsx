import React, { createContext, useContext, useState, useEffect } from "react";

// ── Context ──────────────────────────────────────────────────────────────────
export const ThemeContext = createContext({
  isDark: false,
  toggleTheme: () => {},
});

// ── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  // Baca preferensi yang tersimpan (atau default ke light)
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    // Terapkan class "dark" ke <html> agar Tailwind dark: variant bekerja
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────────────────────
export function useTheme() {
  return useContext(ThemeContext);
}
