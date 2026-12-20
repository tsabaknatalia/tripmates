import { useNavigate } from "react-router";

import { sessionApi, useSessionStore } from "@/entities/session";
import { ROUTES } from "@/shared/config";

import type { RegisterFormOutput } from "./registerFormSchema";

export function useRegister() {
  const navigate = useNavigate();
  const setSession = useSessionStore((state) => state.setSession);

  return async ({ name, email, password }: RegisterFormOutput) => {
    setSession(await sessionApi.register({ name, email, password }));
    await navigate(ROUTES.trips, { replace: true });
  };
}
