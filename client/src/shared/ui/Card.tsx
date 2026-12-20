import { cx } from "@/shared/lib";

import styles from "./Surface.module.css";

import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "article" | "div";
}

export function Card({ as: tag = "div", className, ...rest }: CardProps) {
  const Tag = tag;
  return <Tag {...rest} className={cx(styles.card, className)} />;
}
