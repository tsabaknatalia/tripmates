import { ConflictError, ForbiddenError, NotFoundError } from "../errors/app-error.js";
import { membersRepository } from "../repositories/members.repository.js";
import { usersRepository } from "../repositories/users.repository.js";

import { accessService } from "./access.service.js";

import type { Member, MemberRole } from "@tripmates/shared";

interface RemovalRequest {
  tripId: string;
  actorId: string;
  targetId: string;
}

function assertCanRemove(actorRole: MemberRole, targetRole: MemberRole, isSelf: boolean) {
  if (targetRole === "owner") {
    throw new ConflictError("Організатора не можна вилучити з поїздки");
  }
  if (!isSelf && actorRole !== "owner") {
    throw new ForbiddenError("Вилучати інших учасників може лише організатор");
  }
}

export const membersService = {
  list: async (tripId: string, userId: string): Promise<Member[]> => {
    await accessService.requireMember(tripId, userId);
    return membersRepository.list(tripId);
  },

  invite: async (tripId: string, userId: string, email: string): Promise<Member> => {
    await accessService.requireOwner(tripId, userId);
    const invitee = await usersRepository.findByEmail(email);
    if (!invitee) {
      throw new NotFoundError("Користувача з такою поштою не знайдено. Попросіть його спершу зареєструватися");
    }
    return membersRepository.add(tripId, invitee.id);
  },

  remove: async ({ tripId, actorId, targetId }: RemovalRequest): Promise<void> => {
    const actorRole = await accessService.requireMember(tripId, actorId);
    const targetRole = await membersRepository.findRole(tripId, targetId);
    if (targetRole === null) {
      throw new NotFoundError("Учасника не знайдено");
    }
    assertCanRemove(actorRole, targetRole, actorId === targetId);
    if (await membersRepository.hasFinancialRecords(tripId, targetId)) {
      throw new ConflictError("Учасник має витрати або розрахунки в цій поїздці. Спершу видаліть їх");
    }
    await membersRepository.remove(tripId, targetId);
  },
};
