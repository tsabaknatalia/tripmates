import { httpClient, idempotencyHeaders } from "@/shared/api";

import type { Paginated, TripDetails, TripInput, TripListQuery, TripSummary } from "@tripmates/shared";

export const tripApi = {
  list: async (query: TripListQuery): Promise<Paginated<TripSummary>> =>
    (await httpClient.get<Paginated<TripSummary>>("/trips", { params: query })).data,
  get: async (tripId: string): Promise<TripDetails> => (await httpClient.get<TripDetails>(`/trips/${tripId}`)).data,
  create: async (input: TripInput, idempotencyKey: string): Promise<TripDetails> =>
    (await httpClient.post<TripDetails>("/trips", input, idempotencyHeaders(idempotencyKey))).data,
  update: async (tripId: string, input: TripInput): Promise<TripDetails> =>
    (await httpClient.put<TripDetails>(`/trips/${tripId}`, input)).data,
  remove: async (tripId: string): Promise<void> => {
    await httpClient.delete(`/trips/${tripId}`);
  },
};
