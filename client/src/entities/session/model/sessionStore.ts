import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { AuthResponse, AuthUser } from "@tripmates/shared";

interface SessionState {
  token: string | null;
  user: AuthUser | null;
  setSession: (session: AuthResponse) => void;
  clearSession: () => void;
}

const STORAGE_KEY = "tripmates-session";

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: ({ token, user }) => {
        set({ token, user });
      },
      clearSession: () => {
        set({ token: null, user: null });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ token, user }) => ({ token, user }),
    },
  ),
);

export const selectSessionUser = (state: SessionState) => state.user;
export const selectIsAuthenticated = (state: SessionState) => state.token !== null;
