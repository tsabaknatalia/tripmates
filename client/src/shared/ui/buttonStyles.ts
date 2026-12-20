import { cx } from "@/shared/lib";

import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "medium" | "small";

export interface ButtonLookProps {
  variant?: ButtonVariant | undefined;
  size?: ButtonSize | undefined;
  isFullWidth?: boolean | undefined;
}

export function buttonClassName({ variant = "primary", size = "medium", isFullWidth = false }: ButtonLookProps, extra?: string) {
  return cx(styles.button, styles[variant], size === "small" && styles.small, isFullWidth && styles.fullWidth, extra);
}
