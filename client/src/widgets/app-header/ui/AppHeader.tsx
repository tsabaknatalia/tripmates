import { Link, NavLink } from "react-router";

import { ThemeToggle } from "@/features/theme-toggle";
import { ROUTES } from "@/shared/config";
import { cx } from "@/shared/lib";

import styles from "./AppHeader.module.css";
import { UserMenu } from "./UserMenu";

const navLinkClass = ({ isActive }: { isActive: boolean }) => cx(styles.link, isActive && styles.active);

export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to={ROUTES.home} className={styles.brand} viewTransition>
          <img className={styles.logo} src="/favicon.svg" alt="" width="28" height="28" />
          TripMates
        </Link>
        <nav className={styles.nav} aria-label="Основна навігація">
          <NavLink to={ROUTES.trips} className={navLinkClass} viewTransition>
            Мої поїздки
          </NavLink>
          <NavLink to={ROUTES.about} className={navLinkClass} viewTransition>
            Про застосунок
          </NavLink>
        </nav>
        <div className={styles.toolbar}>
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
