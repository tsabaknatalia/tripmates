import { useQuery } from "@tanstack/react-query";

import { activityApi } from "./activityApi";

export const activityKeys = {
  list: (tripId: string) => ["trips", tripId, "activities"] as const,
  detail: (tripId: string, activityId: string) => ["trips", tripId, "activities", activityId] as const,
};

export function useActivitiesQuery(tripId: string) {
  return useQuery({ queryKey: activityKeys.list(tripId), queryFn: () => activityApi.list(tripId) });
}

export function useActivityQuery(tripId: string, activityId: string) {
  return useQuery({ queryKey: activityKeys.detail(tripId, activityId), queryFn: () => activityApi.get(tripId, activityId) });
}
