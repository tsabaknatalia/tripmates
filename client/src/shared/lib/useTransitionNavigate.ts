import { useNavigate } from "react-router";

export type NavigationDirection = "forward" | "back";

interface TransitionNavigateOptions {
  direction?: NavigationDirection;
  replace?: boolean;
}

export function useTransitionNavigate() {
  const navigate = useNavigate();
  return (to: string, { direction = "forward", replace = false }: TransitionNavigateOptions = {}) => {
    document.documentElement.dataset.navDirection = direction;
    return navigate(to, { replace, viewTransition: true });
  };
}
