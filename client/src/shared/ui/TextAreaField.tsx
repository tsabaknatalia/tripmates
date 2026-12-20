import { useId, type Ref, type TextareaHTMLAttributes } from "react";

import { cx } from "@/shared/lib";

import styles from "./Field.module.css";
import { describedBy } from "./fieldA11y";
import { FieldShell } from "./FieldShell";

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string | undefined;
  hint?: string | undefined;
  ref?: Ref<HTMLTextAreaElement>;
}

export function TextAreaField({ label, error, hint, required, ref, ...rest }: TextAreaFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} isRequired={required}>
      <textarea
        {...rest}
        ref={ref}
        id={id}
        required={required}
        className={cx(styles.control, styles.textarea)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, { error, hint })}
      />
    </FieldShell>
  );
}
