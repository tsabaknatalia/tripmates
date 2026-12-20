import { useMutation, useQueryClient } from "@tanstack/react-query";

import { tripApi, tripKeys } from "@/entities/trip";
import { ROUTES } from "@/shared/config";
import { useTransitionNavigate } from "@/shared/lib";

import type { TripDetails, TripInput } from "@tripmates/shared";

export function useSaveTrip(tripId?: string) {
  const queryClient = useQueryClient();
  const navigate = useTransitionNavigate();

  return useMutation({
    mutationFn: (input: TripInput) => (tripId ? tripApi.update(tripId, input) : tripApi.create(input)),
    onSuccess: async (trip: TripDetails) => {
      queryClient.setQueryData(tripKeys.detail(trip.id), trip);
      await queryClient.invalidateQueries({ queryKey: tripKeys.lists() });
      await navigate(ROUTES.trip(trip.id), { direction: tripId ? "back" : "forward" });
    },
  });
}
