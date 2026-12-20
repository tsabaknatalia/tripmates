import { buildShares, findForeignParticipants } from "../domain/expense-shares.js";
import { NotFoundError, ValidationError } from "../errors/app-error.js";
import { expensesRepository } from "../repositories/expenses.repository.js";
import { membersRepository } from "../repositories/members.repository.js";

import { accessService } from "./access.service.js";
import { idempotencyService } from "./idempotency.service.js";

import type { Expense, ExpenseInput, ExpenseListQuery } from "@tripmates/shared";

interface ExpenseCreate {
  tripId: string;
  userId: string;
  input: ExpenseInput;
  key: string | undefined;
}

interface ExpenseRef {
  tripId: string;
  expenseId: string;
}

async function assertParticipantsAreMembers(tripId: string, input: ExpenseInput) {
  const memberIds = new Set(await membersRepository.listUserIds(tripId));
  if (!memberIds.has(input.paidById)) {
    throw new ValidationError({ paidById: "Платник має бути учасником поїздки" });
  }
  if (findForeignParticipants(input, memberIds).length > 0) {
    const field = input.splitMode === "exact" ? "shares" : "participantIds";
    throw new ValidationError({ [field]: "Витрату можна ділити лише між учасниками поїздки" });
  }
}

async function loadExpense({ tripId, expenseId }: ExpenseRef): Promise<Expense> {
  const expense = await expensesRepository.find(tripId, expenseId);
  if (!expense) {
    throw new NotFoundError("Витрату не знайдено");
  }
  return expense;
}

async function loadEditable(ref: ExpenseRef, userId: string): Promise<Expense> {
  await accessService.requireMember(ref.tripId, userId);
  const expense = await loadExpense(ref);
  await accessService.requireAuthorOrOwner(ref.tripId, userId, expense.createdById);
  return expense;
}

export const expensesService = {
  list: async (tripId: string, userId: string, query: ExpenseListQuery): Promise<Expense[]> => {
    await accessService.requireMember(tripId, userId);
    return expensesRepository.list(tripId, query);
  },

  get: async (ref: ExpenseRef, userId: string): Promise<Expense> => {
    await accessService.requireMember(ref.tripId, userId);
    return loadExpense(ref);
  },

  create: async ({ tripId, userId, input, key }: ExpenseCreate): Promise<Expense> => {
    await accessService.requireMember(tripId, userId);
    await assertParticipantsAreMembers(tripId, input);
    return idempotencyService.createOnce({
      userId,
      key,
      resourceType: "expense",
      create: () => expensesRepository.create({ tripId, input, shares: buildShares(input) }, userId, key),
      load: (expenseId) => loadExpense({ tripId, expenseId }),
    });
  },

  update: async (ref: ExpenseRef, userId: string, input: ExpenseInput): Promise<Expense> => {
    await loadEditable(ref, userId);
    await assertParticipantsAreMembers(ref.tripId, input);
    return expensesRepository.update(ref.expenseId, { tripId: ref.tripId, input, shares: buildShares(input) });
  },

  remove: async (ref: ExpenseRef, userId: string): Promise<void> => {
    await loadEditable(ref, userId);
    await expensesRepository.remove(ref.expenseId);
  },
};
