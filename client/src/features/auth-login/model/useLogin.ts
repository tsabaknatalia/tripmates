import { useLocation, useNavigate } from "react-router";

import { sessionApi, useSessionStore } from "@/entities/session";
import { ROUTES } from "@/shared/config";

import type { LoginInput } from "@tripmates/shared";

function redirectTarget(state: unknown): string {
  if (typeof state === "object" && state !== null && "from" in state && typeof state.from === "string") {
    return state.from;
  }
  return ROUTES.trips;
}

export function useLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const setSession = useSessionStore((state) => state.setSession);

  return async (input: LoginInput) => {
    setSession(await sessionApi.login(input));
    await navigate(redirectTarget(location.state), { replace: true });
  };
}
