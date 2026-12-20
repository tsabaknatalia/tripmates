import styles from "./States.module.css";

interface LoaderProps {
  label?: string;
}

export function Loader({ label = "Завантаження…" }: LoaderProps) {
  return (
    <div className={styles.loader} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
