import { keepPreviousData, queryOptions, useQuery } from "@tanstack/react-query";

import { tripApi } from "./tripApi";

import type { TripListQuery } from "@tripmates/shared";

export const tripKeys = {
  all: ["trips"] as const,
  lists: () => [...tripKeys.all, "list"] as const,
  list: (query: TripListQuery) => [...tripKeys.lists(), query] as const,
  detail: (tripId: string) => [...tripKeys.all, "detail", tripId] as const,
  scope: (tripId: string) => [...tripKeys.all, tripId] as const,
};

export const tripDetailsQuery = (tripId: string) =>
  queryOptions({ queryKey: tripKeys.detail(tripId), queryFn: () => tripApi.get(tripId) });

export function useTripsQuery(query: TripListQuery) {
  return useQuery({ queryKey: tripKeys.list(query), queryFn: () => tripApi.list(query), placeholderData: keepPreviousData });
}

export function useTripQuery(tripId: string) {
  return useQuery(tripDetailsQuery(tripId));
}
