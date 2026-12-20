import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { tripApi, tripKeys } from "@/entities/trip";
import { ROUTES } from "@/shared/config";
import { ConfirmActionButton } from "@/shared/ui";

export function DeleteTripButton({ tripId, title }: { tripId: string; title: string }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const removeTrip = async () => {
    await tripApi.remove(tripId);
    queryClient.removeQueries({ queryKey: tripKeys.detail(tripId) });
    await queryClient.invalidateQueries({ queryKey: tripKeys.lists() });
    await navigate(ROUTES.trips, { replace: true });
  };

  return (
    <ConfirmActionButton
      label="Видалити поїздку"
      title="Видалити поїздку?"
      description={`Поїздку «${title}» буде видалено разом із планом, витратами й розрахунками. Цю дію не можна скасувати.`}
      confirmLabel="Видалити"
      action={removeTrip}
    />
  );
}
