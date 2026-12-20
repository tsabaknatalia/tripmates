import { SPLIT_MODES } from "@tripmates/shared";

import { SPLIT_MODE_LABELS } from "@/entities/expense";
import { FieldGroup } from "@/shared/ui";

import { useExpenseFormContext } from "../model/useExpenseForm";

import styles from "./ExpenseForm.module.css";

export function SplitModeField() {
  const { register } = useExpenseFormContext();
  return (
    <FieldGroup legend="Як поділити витрату">
      <div className={styles.options}>
        {SPLIT_MODES.map((mode) => (
          <label key={mode}>
            <input type="radio" value={mode} {...register("splitMode")} /> {SPLIT_MODE_LABELS[mode]}
          </label>
        ))}
      </div>
    </FieldGroup>
  );
}
