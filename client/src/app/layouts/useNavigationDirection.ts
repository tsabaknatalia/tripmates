import { useEffect } from "react";

const DEFAULT_DIRECTION = "forward";

function directionFromClick(event: MouseEvent): string | null {
  const target = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!(target instanceof HTMLElement)) {
    return null;
  }
  return target.dataset.navDirection ?? DEFAULT_DIRECTION;
}

export function useNavigationDirection() {
  useEffect(() => {
    const root = document.documentElement;
    const rememberDirection = (event: MouseEvent) => {
      const direction = directionFromClick(event);
      if (direction) {
        root.dataset.navDirection = direction;
      }
    };
    const markBack = () => {
      root.dataset.navDirection = "back";
    };
    document.addEventListener("click", rememberDirection, { capture: true });
    window.addEventListener("popstate", markBack);
    return () => {
      document.removeEventListener("click", rememberDirection, { capture: true });
      window.removeEventListener("popstate", markBack);
    };
  }, []);
}
