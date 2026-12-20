import { httpClient, idempotencyHeaders } from "@/shared/api";

import type { Expense, ExpenseInput, ExpenseListQuery } from "@tripmates/shared";

const base = (tripId: string) => `/trips/${tripId}/expenses`;

export const expenseApi = {
  list: async (tripId: string, query: ExpenseListQuery): Promise<Expense[]> =>
    (await httpClient.get<Expense[]>(base(tripId), { params: query })).data,
  get: async (tripId: string, expenseId: string): Promise<Expense> =>
    (await httpClient.get<Expense>(`${base(tripId)}/${expenseId}`)).data,
  create: async (tripId: string, input: ExpenseInput, idempotencyKey: string): Promise<Expense> =>
    (await httpClient.post<Expense>(base(tripId), input, idempotencyHeaders(idempotencyKey))).data,
  update: async (tripId: string, expenseId: string, input: ExpenseInput): Promise<Expense> =>
    (await httpClient.put<Expense>(`${base(tripId)}/${expenseId}`, input)).data,
  remove: async (tripId: string, expenseId: string): Promise<void> => {
    await httpClient.delete(`${base(tripId)}/${expenseId}`);
  },
};
