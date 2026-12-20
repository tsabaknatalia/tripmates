import { Card } from "./Card";
import styles from "./Form.module.css";

import type { ReactNode } from "react";

interface FormPanelProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function FormPanel({ title, children, footer }: FormPanelProps) {
  return (
    <Card as="section" className={styles.panel} aria-labelledby="form-panel-title">
      <h1 id="form-panel-title" className={styles.panelTitle}>
        {title}
      </h1>
      {children}
      {footer}
    </Card>
  );
}
