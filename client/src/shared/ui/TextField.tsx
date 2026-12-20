import { useId, type InputHTMLAttributes, type Ref } from "react";

import styles from "./Field.module.css";
import { describedBy } from "./fieldA11y";
import { FieldShell } from "./FieldShell";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | undefined;
  hint?: string | undefined;
  ref?: Ref<HTMLInputElement>;
}

export function TextField({ label, error, hint, required, ref, ...rest }: TextFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} isRequired={required}>
      <input
        {...rest}
        ref={ref}
        id={id}
        required={required}
        className={styles.control}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, { error, hint })}
      />
    </FieldShell>
  );
}
