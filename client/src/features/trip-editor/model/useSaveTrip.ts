import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { tripApi, tripKeys } from "@/entities/trip";
import { ROUTES } from "@/shared/config";

import type { TripDetails, TripInput } from "@tripmates/shared";

export function useSaveTrip(tripId?: string) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (input: TripInput) => (tripId ? tripApi.update(tripId, input) : tripApi.create(input)),
    onSuccess: async (trip: TripDetails) => {
      queryClient.setQueryData(tripKeys.detail(trip.id), trip);
      await queryClient.invalidateQueries({ queryKey: tripKeys.lists() });
      await navigate(ROUTES.trip(trip.id));
    },
  });
}
