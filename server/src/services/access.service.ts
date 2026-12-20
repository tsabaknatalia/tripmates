import { ForbiddenError, NotFoundError } from "../errors/app-error.js";
import { membersRepository } from "../repositories/members.repository.js";

import type { MemberRole } from "@tripmates/shared";

export const accessService = {
  requireMember: async (tripId: string, userId: string): Promise<MemberRole> => {
    const role = await membersRepository.findRole(tripId, userId);
    if (role === null) {
      throw new NotFoundError("Поїздку не знайдено");
    }
    return role;
  },

  requireOwner: async (tripId: string, userId: string): Promise<void> => {
    const role = await accessService.requireMember(tripId, userId);
    if (role !== "owner") {
      throw new ForbiddenError("Цю дію може виконати лише організатор поїздки");
    }
  },

  requireAuthorOrOwner: async (tripId: string, userId: string, authorId: string): Promise<void> => {
    const role = await accessService.requireMember(tripId, userId);
    if (role !== "owner" && authorId !== userId) {
      throw new ForbiddenError("Змінювати запис може лише його автор або організатор поїздки");
    }
  },
};
