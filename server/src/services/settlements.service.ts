import { NotFoundError, ValidationError } from "../errors/app-error.js";
import { membersRepository } from "../repositories/members.repository.js";
import { settlementsRepository } from "../repositories/settlements.repository.js";

import { accessService } from "./access.service.js";

import type { Settlement, SettlementInput } from "@tripmates/shared";

interface SettlementRef {
  tripId: string;
  settlementId: string;
}

async function assertMembers(tripId: string, input: SettlementInput) {
  const memberIds = new Set(await membersRepository.listUserIds(tripId));
  if (!memberIds.has(input.fromUserId)) {
    throw new ValidationError({ fromUserId: "Платник має бути учасником поїздки" });
  }
  if (!memberIds.has(input.toUserId)) {
    throw new ValidationError({ toUserId: "Отримувач має бути учасником поїздки" });
  }
}

export const settlementsService = {
  list: async (tripId: string, userId: string): Promise<Settlement[]> => {
    await accessService.requireMember(tripId, userId);
    return settlementsRepository.list(tripId);
  },

  create: async (tripId: string, userId: string, input: SettlementInput): Promise<Settlement> => {
    await accessService.requireMember(tripId, userId);
    await assertMembers(tripId, input);
    return settlementsRepository.create(tripId, userId, input);
  },

  remove: async ({ tripId, settlementId }: SettlementRef, userId: string): Promise<void> => {
    await accessService.requireMember(tripId, userId);
    const settlement = await settlementsRepository.find(tripId, settlementId);
    if (!settlement) {
      throw new NotFoundError("Розрахунок не знайдено");
    }
    await accessService.requireAuthorOrOwner(tripId, userId, settlement.createdById);
    await settlementsRepository.remove(settlementId);
  },
};
