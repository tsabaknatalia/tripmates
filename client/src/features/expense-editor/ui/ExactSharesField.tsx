import { splitEvenly, type Currency, type Member } from "@tripmates/shared";
import { useFieldArray } from "react-hook-form";

import { errorMessageAt, parseMoneyInput, toMoneyInput } from "@/shared/lib";
import { Button, FieldGroup, TextField } from "@/shared/ui";

import { useExpenseFormContext } from "../model/useExpenseForm";

import styles from "./ExpenseForm.module.css";
import { SharesSummary } from "./SharesSummary";

interface ExactSharesFieldProps {
  members: readonly Member[];
  currency: Currency;
}

export function ExactSharesField({ members, currency }: ExactSharesFieldProps) {
  const { control, register, getValues, formState } = useExpenseFormContext();
  const { fields, replace } = useFieldArray({ control, name: "shares" });
  const names = new Map(members.map((member) => [member.userId, member.name]));

  const fillEvenly = () => {
    const total = parseMoneyInput(getValues("amount"));
    if (Number.isNaN(total) || fields.length === 0) {
      return;
    }
    const parts = splitEvenly(total, fields.length);
    replace(fields.map((row, index) => ({ userId: row.userId, amount: toMoneyInput(parts[index] ?? 0) })));
  };

  return (
    <FieldGroup legend="Частка кожного учасника" error={errorMessageAt(formState.errors, "shares")}>
      <div className={styles.shares}>
        {fields.map((row, index) => (
          <TextField
            key={row.id}
            label={names.get(row.userId) ?? "Учасник"}
            inputMode="decimal"
            placeholder="0"
            error={errorMessageAt(formState.errors, `shares.${index}.amount`)}
            {...register(`shares.${index}.amount`)}
          />
        ))}
      </div>
      <SharesSummary currency={currency} />
      <Button variant="secondary" size="small" onClick={fillEvenly}>
        Заповнити порівну
      </Button>
    </FieldGroup>
  );
}
