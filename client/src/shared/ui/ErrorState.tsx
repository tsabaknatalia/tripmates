import { toApiError } from "@/shared/api";

import { Button } from "./Button";
import styles from "./States.module.css";

interface ErrorStateProps {
  error: unknown;
  title?: string;
  onRetry?: () => void;
}

export function ErrorState({ error, title = "Не вдалося завантажити дані", onRetry }: ErrorStateProps) {
  return (
    <div className={styles.state} role="alert">
      <h2 className={styles.stateTitle}>{title}</h2>
      <p className={styles.stateText}>{toApiError(error).message}</p>
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry}>
          Спробувати ще раз
        </Button>
      ) : null}
    </div>
  );
}
