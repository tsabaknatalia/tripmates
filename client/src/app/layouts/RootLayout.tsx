import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router";

import { Loader } from "@/shared/ui";
import { AppHeader } from "@/widgets/app-header";

import { FlightOverlay } from "./FlightOverlay";
import styles from "./RootLayout.module.css";
import { useNavigationDirection } from "./useNavigationDirection";

export function RootLayout() {
  useNavigationDirection();
  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#main">
        Перейти до основного вмісту
      </a>
      <AppHeader />
      <main id="main" className={styles.main} tabIndex={-1}>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className={styles.footer}>TripMates · курсовий проєкт, 2026</footer>
      <FlightOverlay />
      <ScrollRestoration />
    </div>
  );
}
