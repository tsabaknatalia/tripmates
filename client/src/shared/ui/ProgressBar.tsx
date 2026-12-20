import { cx } from "@/shared/lib";

import styles from "./Surface.module.css";

interface ProgressBarProps {
  label: string;
  value: number;
  max: number;
  valueText: string;
}

const PERCENT = 100;

export function ProgressBar({ label, value, max, valueText }: ProgressBarProps) {
  const percent = max > 0 ? Math.min(PERCENT, Math.round((value / max) * PERCENT)) : 0;
  const isOver = value > max;
  return (
    <div className={styles.progress}>
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(value, max)}
        aria-valuetext={valueText}
      >
        <div className={cx(styles.progressBar, isOver && styles.progressOver)} style={{ width: `${String(percent)}%` }} />
      </div>
      <span>{valueText}</span>
    </div>
  );
}
