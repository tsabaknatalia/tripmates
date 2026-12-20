import { useQueryClient } from "@tanstack/react-query";

import { expenseApi } from "@/entities/expense";
import { tripKeys } from "@/entities/trip";
import { ConfirmActionButton } from "@/shared/ui";

import type { Expense } from "@tripmates/shared";

export function DeleteExpenseButton({ expense }: { expense: Expense }) {
  const queryClient = useQueryClient();

  const removeExpense = async () => {
    await expenseApi.remove(expense.tripId, expense.id);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: tripKeys.scope(expense.tripId) }),
      queryClient.invalidateQueries({ queryKey: tripKeys.detail(expense.tripId) }),
    ]);
  };

  return (
    <ConfirmActionButton
      label="Видалити"
      title="Видалити витрату?"
      description={`Витрату «${expense.title}» буде видалено, баланси учасників перерахуються.`}
      confirmLabel="Видалити"
      action={removeExpense}
    />
  );
}
