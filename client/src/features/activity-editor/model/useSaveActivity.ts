import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { activityApi, activityKeys } from "@/entities/activity";
import { ROUTES } from "@/shared/config";

import type { ActivityInput } from "@tripmates/shared";

export function useSaveActivity(tripId: string, activityId?: string) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (input: ActivityInput) =>
      activityId ? activityApi.update(tripId, activityId, input) : activityApi.create(tripId, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: activityKeys.list(tripId) });
      await navigate(ROUTES.tripPlan(tripId));
    },
  });
}
