import { useEffect } from "react";

import { applyTheme, revealTheme } from "../model/revealTheme";
import { THEMES, useThemeStore, type Theme } from "../model/themeStore";

import { ThemeIcon } from "./ThemeIcon";
import styles from "./ThemeToggle.module.css";

const THEME_LABELS: Record<Theme, string> = { system: "Як у системі", light: "Світла", dark: "Темна" };

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const chooseTheme = (origin: Element, option: Theme) => {
    revealTheme(origin, () => {
      applyTheme(option);
      setTheme(option);
    });
  };

  return (
    <fieldset className={styles.group}>
      <legend className="visually-hidden">Тема оформлення</legend>
      <span className={styles.thumb} aria-hidden="true" />
      {THEMES.map((option) => (
        <label key={option} className={styles.option} title={THEME_LABELS[option]}>
          <input
            type="radio"
            className={styles.input}
            name="theme"
            value={option}
            checked={theme === option}
            onChange={(event) => { chooseTheme(event.currentTarget, option); }}
          />
          <ThemeIcon theme={option} />
          <span className="visually-hidden">{THEME_LABELS[option]}</span>
        </label>
      ))}
    </fieldset>
  );
}
