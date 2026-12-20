import { useSessionStore } from "@/entities/session";
import { connectAuth, queryClient } from "@/shared/api";

export function connectSession() {
  connectAuth({
    getToken: () => useSessionStore.getState().token,
    onUnauthorized: () => {
      useSessionStore.getState().clearSession();
      queryClient.clear();
    },
  });
}
