import { useQueryClient } from "@tanstack/react-query";

import { useSessionStore } from "@/entities/session";
import { ROUTES } from "@/shared/config";
import { useTransitionNavigate } from "@/shared/lib";
import { Button } from "@/shared/ui";

export function LogoutButton() {
  const navigate = useTransitionNavigate();
  const queryClient = useQueryClient();
  const clearSession = useSessionStore((state) => state.clearSession);

  const handleLogout = () => {
    clearSession();
    queryClient.clear();
    void navigate(ROUTES.home, { direction: "back" });
  };

  return (
    <Button variant="ghost" size="small" onClick={handleLogout}>
      Вийти
    </Button>
  );
}
