import type { Theme } from "./themeStore";

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") {
    delete root.dataset.theme;
    return;
  }
  root.dataset.theme = theme;
}

export function revealTheme(origin: Element, change: () => void) {
  const isMotionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isMotionReduced || !("startViewTransition" in document)) {
    change();
    return;
  }
  const root = document.documentElement;
  const { left, top, width, height } = origin.getBoundingClientRect();
  root.style.setProperty("--reveal-x", `${String(left + width / 2)}px`);
  root.style.setProperty("--reveal-y", `${String(top + height / 2)}px`);
  root.dataset.themeReveal = "";
  const transition = document.startViewTransition(change);
  void transition.finished.finally(() => { delete root.dataset.themeReveal; });
}
