import { useWatch } from "react-hook-form";

import { formatMoney, parseMoneyInput } from "@/shared/lib";

import { useExpenseFormContext } from "../model/useExpenseForm";

import styles from "./ExpenseForm.module.css";

import type { Currency } from "@tripmates/shared";

const amountOrZero = (value: string) => {
  const amount = parseMoneyInput(value);
  return Number.isNaN(amount) ? 0 : amount;
};

export function SharesSummary({ currency }: { currency: Currency }) {
  const { control } = useExpenseFormContext();
  const [totalText, rows] = useWatch({ control, name: ["amount", "shares"] });
  const total = amountOrZero(totalText);
  const allocated = rows.reduce((sum, row) => sum + amountOrZero(row.amount), 0);
  const difference = total - allocated;

  return (
    <p className={styles.summary} aria-live="polite">
      <span>
        Розподілено {formatMoney(allocated, currency)} з {formatMoney(total, currency)}
      </span>
      <span className={difference === 0 ? styles.balanced : styles.mismatch}>
        {difference === 0 ? "Суми зійшлися" : `Залишок ${formatMoney(difference, currency)}`}
      </span>
    </p>
  );
}
