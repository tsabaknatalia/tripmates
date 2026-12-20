import styles from "./Field.module.css";

import type { InputHTMLAttributes, Ref } from "react";


interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  ref?: Ref<HTMLInputElement>;
}

export function Checkbox({ label, ref, ...rest }: CheckboxProps) {
  return (
    <label className={styles.checkbox}>
      <input {...rest} ref={ref} type="checkbox" />
      <span>{label}</span>
    </label>
  );
}
