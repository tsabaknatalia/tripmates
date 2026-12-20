import { formatDate, formatMoney } from "@/shared/lib";
import { Badge } from "@/shared/ui";

import { EXPENSE_CATEGORY_LABELS } from "../model/labels";

import styles from "./ExpenseRow.module.css";

import type { Currency, Expense } from "@tripmates/shared";
import type { ReactNode } from "react";

interface ExpenseRowProps {
  expense: Expense;
  currency: Currency;
  payerName: string;
  actions?: ReactNode;
}

export function ExpenseRow({ expense, currency, payerName, actions }: ExpenseRowProps) {
  return (
    <article className={styles.row}>
      <h3 className={styles.title}>{expense.title}</h3>
      <span className={styles.amount}>{formatMoney(expense.amount, currency)}</span>
      <p className={styles.meta}>
        <Badge>{EXPENSE_CATEGORY_LABELS[expense.category]}</Badge>
        <span>{formatDate(expense.spentOn)}</span>
        <span>Платив(ла): {payerName}</span>
        <span>Ділиться на {expense.shares.length}</span>
      </p>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </article>
  );
}
