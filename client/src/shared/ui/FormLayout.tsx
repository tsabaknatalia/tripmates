import { cx } from "@/shared/lib";

import styles from "./Form.module.css";

import type { FormHTMLAttributes, ReactNode } from "react";

export function Form(props: FormHTMLAttributes<HTMLFormElement>) {
  return <form {...props} noValidate className={styles.form} />;
}

interface FormRowProps {
  columns?: 1 | 2 | 3;
  children: ReactNode;
}

const COLUMN_CLASSES = { 1: undefined, 2: styles.two, 3: styles.three } as const;

export function FormRow({ columns = 1, children }: FormRowProps) {
  return <div className={cx(styles.row, COLUMN_CLASSES[columns])}>{children}</div>;
}

export function FormActions({ children }: { children: ReactNode }) {
  return <div className={styles.actions}>{children}</div>;
}

interface FieldGroupProps {
  legend: string;
  error?: string | undefined;
  children: ReactNode;
}

export function FieldGroup({ legend, error, children }: FieldGroupProps) {
  return (
    <fieldset className={styles.fieldset} aria-invalid={error ? true : undefined}>
      <legend className={styles.legend}>{legend}</legend>
      {children}
      {error ? (
        <p role="alert" className={styles.groupError}>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
