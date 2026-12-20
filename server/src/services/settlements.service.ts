import { NotFoundError, ValidationError } from "../errors/app-error.js";
import { membersRepository } from "../repositories/members.repository.js";
import { settlementsRepository, type SettlementWrite } from "../repositories/settlements.repository.js";

import { accessService } from "./access.service.js";
import { idempotencyService } from "./idempotency.service.js";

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

async function loadSettlement({ tripId, settlementId }: SettlementRef): Promise<Settlement> {
  const settlement = await settlementsRepository.find(tripId, settlementId);
  if (!settlement) {
    throw new NotFoundError("Розрахунок не знайдено");
  }
  return settlement;
}

export const settlementsService = {
  list: async (tripId: string, userId: string): Promise<Settlement[]> => {
    await accessService.requireMember(tripId, userId);
    return settlementsRepository.list(tripId);
  },

  create: async ({ tripId, createdById, input, key }: SettlementWrite): Promise<Settlement> => {
    await accessService.requireMember(tripId, createdById);
    await assertMembers(tripId, input);
    return idempotencyService.createOnce({
      userId: createdById,
      key,
      resourceType: "settlement",
      create: () => settlementsRepository.create({ tripId, createdById, input, key }),
      load: (settlementId) => loadSettlement({ tripId, settlementId }),
    });
  },

  remove: async ({ tripId, settlementId }: SettlementRef, userId: string): Promise<void> => {
    await accessService.requireMember(tripId, userId);
    const settlement = await loadSettlement({ tripId, settlementId });
    await accessService.requireAuthorOrOwner(tripId, userId, settlement.createdById);
    await settlementsRepository.remove(settlementId);
  },
};
