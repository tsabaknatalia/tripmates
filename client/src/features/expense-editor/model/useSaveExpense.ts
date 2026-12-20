import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { expenseApi } from "@/entities/expense";
import { tripKeys } from "@/entities/trip";
import { ROUTES } from "@/shared/config";

import type { ExpenseInput } from "@tripmates/shared";

export function useSaveExpense(tripId: string, expenseId?: string) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (input: ExpenseInput) => (expenseId ? expenseApi.update(tripId, expenseId, input) : expenseApi.create(tripId, input)),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: tripKeys.scope(tripId) }),
        queryClient.invalidateQueries({ queryKey: tripKeys.detail(tripId) }),
        queryClient.invalidateQueries({ queryKey: tripKeys.lists() }),
      ]);
      await navigate(ROUTES.tripExpenses(tripId));
    },
  });
}
