import { useRouteError } from "react-router";

import { ErrorState } from "@/shared/ui";

import styles from "./RouteErrorPage.module.css";

export function RouteErrorPage() {
  const error = useRouteError();
  return (
    <main id="main" className={styles.page}>
      <h1>Щось пішло не так</h1>
      <ErrorState
        error={error}
        title="Сторінка не змогла відобразитися"
        onRetry={() => {
          window.location.reload();
        }}
      />
    </main>
  );
}
