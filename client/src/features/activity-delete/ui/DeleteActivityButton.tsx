import { useQueryClient } from "@tanstack/react-query";

import { activityApi, activityKeys } from "@/entities/activity";
import { ConfirmActionButton } from "@/shared/ui";

import type { Activity } from "@tripmates/shared";

export function DeleteActivityButton({ activity }: { activity: Activity }) {
  const queryClient = useQueryClient();

  const removeActivity = async () => {
    await activityApi.remove(activity.tripId, activity.id);
    await queryClient.invalidateQueries({ queryKey: activityKeys.list(activity.tripId) });
  };

  return (
    <ConfirmActionButton
      label="Видалити"
      title="Видалити пункт плану?"
      description={`«${activity.title}» буде прибрано з плану поїздки.`}
      confirmLabel="Видалити"
      action={removeActivity}
    />
  );
}
