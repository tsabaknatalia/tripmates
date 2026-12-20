import { EXPENSE_CATEGORIES, SPLIT_MODES, expenseInputSchema, type ExpenseInput } from "@tripmates/shared";
import { z } from "zod";

import { parseMoneyInput } from "@/shared/lib";

const shareRowSchema = z.object({ userId: z.string(), amount: z.string() });

const expenseFormShape = z.object({
  title: z.string(),
  amount: z.string(),
  category: z.enum(EXPENSE_CATEGORIES),
  spentOn: z.string(),
  paidById: z.string(),
  splitMode: z.enum(SPLIT_MODES),
  participantIds: z.array(z.string()),
  shares: z.array(shareRowSchema),
});

type ExpenseFormShape = z.output<typeof expenseFormShape>;

function toExpenseInput(values: ExpenseFormShape): z.input<typeof expenseInputSchema> {
  const base = {
    title: values.title,
    amount: parseMoneyInput(values.amount),
    category: values.category,
    spentOn: values.spentOn,
    paidById: values.paidById,
  };
  if (values.splitMode === "equal") {
    return { ...base, splitMode: "equal", participantIds: values.participantIds };
  }
  const shares = values.shares.map((row) => ({ userId: row.userId, amount: row.amount.trim() === "" ? 0 : parseMoneyInput(row.amount) }));
  return { ...base, splitMode: "exact", shares };
}

export const expenseFormSchema = expenseFormShape.transform(toExpenseInput).pipe(expenseInputSchema);

export type ExpenseFormValues = z.input<typeof expenseFormSchema>;
export type ExpenseFormOutput = ExpenseInput;
export type ShareRow = z.infer<typeof shareRowSchema>;

export const EXPENSE_FORM_FIELDS = ["title", "amount", "category", "spentOn", "paidById", "participantIds", "shares"] as const;
