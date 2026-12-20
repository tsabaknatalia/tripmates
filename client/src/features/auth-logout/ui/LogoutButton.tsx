import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { useSessionStore } from "@/entities/session";
import { ROUTES } from "@/shared/config";
import { Button } from "@/shared/ui";

export function LogoutButton() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const clearSession = useSessionStore((state) => state.clearSession);

  const handleLogout = () => {
    clearSession();
    queryClient.clear();
    void navigate(ROUTES.home);
  };

  return (
    <Button variant="ghost" size="small" onClick={handleLogout}>
      Вийти
    </Button>
  );
}
