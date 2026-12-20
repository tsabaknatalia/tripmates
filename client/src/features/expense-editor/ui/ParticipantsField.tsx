import { useController } from "react-hook-form";

import { errorMessageAt } from "@/shared/lib";
import { Checkbox, FieldGroup } from "@/shared/ui";

import { useExpenseFormContext } from "../model/useExpenseForm";

import styles from "./ExpenseForm.module.css";

import type { Member } from "@tripmates/shared";

export function ParticipantsField({ members }: { members: readonly Member[] }) {
  const { control, formState } = useExpenseFormContext();
  const { field } = useController({ control, name: "participantIds" });

  const toggle = (userId: string, isChecked: boolean) => {
    field.onChange(isChecked ? [...field.value, userId] : field.value.filter((id) => id !== userId));
  };

  return (
    <FieldGroup legend="Хто ділить витрату" error={errorMessageAt(formState.errors, "participantIds")}>
      <div className={styles.options}>
        {members.map((member) => (
          <Checkbox
            key={member.userId}
            label={member.name}
            checked={field.value.includes(member.userId)}
            onChange={(event) => { toggle(member.userId, event.target.checked); }}
            onBlur={field.onBlur}
          />
        ))}
      </div>
    </FieldGroup>
  );
}
