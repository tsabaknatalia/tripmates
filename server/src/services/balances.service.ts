import { computeBalances, suggestTransfers } from "../domain/balances.js";
import { expensesRepository } from "../repositories/expenses.repository.js";
import { membersRepository } from "../repositories/members.repository.js";
import { settlementsRepository } from "../repositories/settlements.repository.js";

import { accessService } from "./access.service.js";

import type { TripBalances } from "@tripmates/shared";

export const balancesService = {
  get: async (tripId: string, userId: string): Promise<TripBalances> => {
    await accessService.requireMember(tripId, userId);
    const [memberIds, expenses, settlements] = await Promise.all([
      membersRepository.listUserIds(tripId),
      expensesRepository.list(tripId, {}),
      settlementsRepository.list(tripId),
    ]);
    const balances = computeBalances(memberIds, expenses, settlements);
    return {
      totalSpent: expenses.reduce((sum, expense) => sum + expense.amount, 0),
      balances,
      transfers: suggestTransfers(balances),
    };
  },
};
