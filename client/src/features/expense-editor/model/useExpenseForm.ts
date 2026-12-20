import { useFormContext } from "react-hook-form";

import type { ExpenseFormOutput, ExpenseFormValues } from "./expenseFormSchema";

export function useExpenseFormContext() {
  return useFormContext<ExpenseFormValues, unknown, ExpenseFormOutput>();
}
