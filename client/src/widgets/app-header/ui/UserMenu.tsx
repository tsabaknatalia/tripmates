import { selectSessionUser, useSessionStore } from "@/entities/session";
import { LogoutButton } from "@/features/auth-logout";
import { ROUTES } from "@/shared/config";
import { ButtonLink } from "@/shared/ui";

import styles from "./AppHeader.module.css";

export function UserMenu() {
  const user = useSessionStore(selectSessionUser);
  if (!user) {
    return (
      <div className={styles.tools}>
        <ButtonLink to={ROUTES.login} variant="ghost" size="small">
          Увійти
        </ButtonLink>
        <ButtonLink to={ROUTES.register} size="small">
          Реєстрація
        </ButtonLink>
      </div>
    );
  }
  return (
    <div className={styles.tools}>
      <span className={styles.userName}>{user.name}</span>
      <LogoutButton />
    </div>
  );
}
