import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { expenseApi } from "./expenseApi";

import type { ExpenseListQuery } from "@tripmates/shared";

export const expenseKeys = {
  list: (tripId: string, query: ExpenseListQuery) => ["trips", tripId, "expenses", "list", query] as const,
  detail: (tripId: string, expenseId: string) => ["trips", tripId, "expenses", expenseId] as const,
};

export function useExpensesQuery(tripId: string, query: ExpenseListQuery) {
  return useQuery({
    queryKey: expenseKeys.list(tripId, query),
    queryFn: () => expenseApi.list(tripId, query),
    placeholderData: keepPreviousData,
  });
}

export function useExpenseQuery(tripId: string, expenseId: string) {
  return useQuery({ queryKey: expenseKeys.detail(tripId, expenseId), queryFn: () => expenseApi.get(tripId, expenseId) });
}
