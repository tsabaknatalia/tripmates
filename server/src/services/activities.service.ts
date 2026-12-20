import { NotFoundError, ValidationError } from "../errors/app-error.js";
import { activitiesRepository } from "../repositories/activities.repository.js";
import { tripsRepository } from "../repositories/trips.repository.js";

import { accessService } from "./access.service.js";

import type { Activity, ActivityInput } from "@tripmates/shared";

interface ActivityRef {
  tripId: string;
  activityId: string;
}

async function assertDateWithinTrip(tripId: string, date: string) {
  const range = await tripsRepository.findDateRange(tripId);
  if (!range) {
    throw new NotFoundError("Поїздку не знайдено");
  }
  if (date < range.startDate || date > range.endDate) {
    throw new ValidationError({ date: `Дата має бути в межах поїздки: з ${range.startDate} по ${range.endDate}` });
  }
}

async function loadActivity({ tripId, activityId }: ActivityRef): Promise<Activity> {
  const activity = await activitiesRepository.find(tripId, activityId);
  if (!activity) {
    throw new NotFoundError("Пункт плану не знайдено");
  }
  return activity;
}

async function loadEditable(ref: ActivityRef, userId: string): Promise<Activity> {
  await accessService.requireMember(ref.tripId, userId);
  const activity = await loadActivity(ref);
  await accessService.requireAuthorOrOwner(ref.tripId, userId, activity.createdById);
  return activity;
}

export const activitiesService = {
  list: async (tripId: string, userId: string): Promise<Activity[]> => {
    await accessService.requireMember(tripId, userId);
    return activitiesRepository.list(tripId);
  },

  get: async (ref: ActivityRef, userId: string): Promise<Activity> => {
    await accessService.requireMember(ref.tripId, userId);
    return loadActivity(ref);
  },

  create: async (tripId: string, userId: string, input: ActivityInput): Promise<Activity> => {
    await accessService.requireMember(tripId, userId);
    await assertDateWithinTrip(tripId, input.date);
    return activitiesRepository.create(tripId, userId, input);
  },

  update: async (ref: ActivityRef, userId: string, input: ActivityInput): Promise<Activity> => {
    await loadEditable(ref, userId);
    await assertDateWithinTrip(ref.tripId, input.date);
    return activitiesRepository.update(ref.activityId, input);
  },

  remove: async (ref: ActivityRef, userId: string): Promise<void> => {
    await loadEditable(ref, userId);
    await activitiesRepository.remove(ref.activityId);
  },
};
