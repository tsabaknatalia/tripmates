import { httpClient, idempotencyHeaders } from "@/shared/api";

import type { Settlement, SettlementInput, TripBalances } from "@tripmates/shared";

const base = (tripId: string) => `/trips/${tripId}/settlements`;

export const settlementApi = {
  list: async (tripId: string): Promise<Settlement[]> => (await httpClient.get<Settlement[]>(base(tripId))).data,
  create: async (tripId: string, input: SettlementInput, idempotencyKey: string): Promise<Settlement> =>
    (await httpClient.post<Settlement>(base(tripId), input, idempotencyHeaders(idempotencyKey))).data,
  remove: async (tripId: string, settlementId: string): Promise<void> => {
    await httpClient.delete(`${base(tripId)}/${settlementId}`);
  },
  balances: async (tripId: string): Promise<TripBalances> => (await httpClient.get<TripBalances>(`/trips/${tripId}/balances`)).data,
};
