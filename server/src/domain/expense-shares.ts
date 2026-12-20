import { splitEvenly } from "@tripmates/shared";

import type { ExpenseInput, ExpenseShare } from "@tripmates/shared";

export function buildShares(input: ExpenseInput): ExpenseShare[] {
  if (input.splitMode === "exact") {
    return input.shares.map((share) => ({ ...share }));
  }
  const amounts = splitEvenly(input.amount, input.participantIds.length);
  return input.participantIds.map((userId, index) => ({ userId, amount: amounts[index] ?? 0 }));
}

export function findForeignParticipants(input: ExpenseInput, memberIds: ReadonlySet<string>): string[] {
  const shareUserIds = input.splitMode === "exact" ? input.shares.map((share) => share.userId) : input.participantIds;
  return shareUserIds.filter((userId) => !memberIds.has(userId));
}
