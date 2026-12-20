import { Skeleton } from "@/shared/ui";

import styles from "./TripList.module.css";

const PLACEHOLDERS = ["a", "b", "c", "d", "e", "f"] as const;

export function TripListSkeleton() {
  return (
    <ul className={styles.grid} aria-busy="true" aria-label="Завантаження поїздок">
      {PLACEHOLDERS.map((key) => (
        <li key={key}>
          <Skeleton height="12rem" />
        </li>
      ))}
    </ul>
  );
}
