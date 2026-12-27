import { useState } from "react";
import { useLocation } from "react-router";

import styles from "./FlightOverlay.module.css";

const TRIP_TAB = /^(\/trips\/(?!new)[^/]+)\/(plan|expenses|balances|members)$/;

export function FlightOverlay() {
  const section = useLocation().pathname.replace(TRIP_TAB, "$1");
  const [firstSection] = useState(section);
  const [hasMoved, setHasMoved] = useState(false);
  if (!hasMoved && section !== firstSection) {
    setHasMoved(true);
  }
  if (!hasMoved) {
    return null;
  }
  return (
    <div key={section} className={styles.sky} aria-hidden="true">
      <div className={styles.flight}>
        <span className={styles.cloud} />
        <span className={styles.trail} />
        <svg className={styles.plane} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12c0-.9-.8-1.5-2-1.5h-5L10 3H8l2.5 7.5H6L4 8H2.5L4 12l-1.5 4H4l2-2.5h4.5L8 21h2l5-7.5h5c1.2 0 2-.6 2-1.5Z" />
        </svg>
      </div>
    </div>
  );
}
