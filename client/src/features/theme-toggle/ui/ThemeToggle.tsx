import { useEffect } from "react";

import { THEMES, useThemeStore, type Theme } from "../model/themeStore";

import styles from "./ThemeToggle.module.css";

const THEME_LABELS: Record<Theme, string> = { system: "Як у системі", light: "Світла", dark: "Темна" };

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      delete root.dataset.theme;
      return;
    }
    root.dataset.theme = theme;
  }, [theme]);

  return (
    <select
      className={styles.select}
      aria-label="Тема оформлення"
      value={theme}
      onChange={(event) => { setTheme(event.target.value as Theme); }}
    >
      {THEMES.map((option) => (
        <option key={option} value={option}>
          {THEME_LABELS[option]}
        </option>
      ))}
    </select>
  );
}
