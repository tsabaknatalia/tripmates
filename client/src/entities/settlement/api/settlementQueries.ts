import { useQuery } from "@tanstack/react-query";

import { settlementApi } from "./settlementApi";

export const settlementKeys = {
  list: (tripId: string) => ["trips", tripId, "settlements"] as const,
  balances: (tripId: string) => ["trips", tripId, "balances"] as const,
};

export function useSettlementsQuery(tripId: string) {
  return useQuery({ queryKey: settlementKeys.list(tripId), queryFn: () => settlementApi.list(tripId) });
}

export function useBalancesQuery(tripId: string) {
  return useQuery({ queryKey: settlementKeys.balances(tripId), queryFn: () => settlementApi.balances(tripId) });
}
