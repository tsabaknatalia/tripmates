import { NotFoundError } from "../errors/app-error.js";
import { tripsRepository } from "../repositories/trips.repository.js";

import { accessService } from "./access.service.js";

import type { Paginated, TripDetails, TripInput, TripListQuery, TripSummary } from "@tripmates/shared";

async function loadDetails(tripId: string, userId: string): Promise<TripDetails> {
  const details = await tripsRepository.findDetails(tripId, userId);
  if (!details) {
    throw new NotFoundError("Поїздку не знайдено");
  }
  return details;
}

export const tripsService = {
  list: async (userId: string, query: TripListQuery): Promise<Paginated<TripSummary>> => {
    const { items, total } = await tripsRepository.list(userId, query);
    return {
      items,
      total,
      page: query.page,
      pageSize: query.pageSize,
      totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
    };
  },

  get: async (tripId: string, userId: string): Promise<TripDetails> => {
    await accessService.requireMember(tripId, userId);
    return loadDetails(tripId, userId);
  },

  create: async (userId: string, input: TripInput): Promise<TripDetails> => {
    const tripId = await tripsRepository.create(userId, input);
    return loadDetails(tripId, userId);
  },

  update: async (tripId: string, userId: string, input: TripInput): Promise<TripDetails> => {
    await accessService.requireOwner(tripId, userId);
    await tripsRepository.update(tripId, input);
    return loadDetails(tripId, userId);
  },

  remove: async (tripId: string, userId: string): Promise<void> => {
    await accessService.requireOwner(tripId, userId);
    await tripsRepository.remove(tripId);
  },
};
