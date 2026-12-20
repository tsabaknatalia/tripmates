import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router";

import { tripApi, tripKeys } from "@/entities/trip";
import { toApiError } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { Button, ConfirmDialog, FormAlert } from "@/shared/ui";

export function DeleteTripButton({ tripId, title }: { tripId: string; title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const removal = useMutation({
    mutationFn: () => tripApi.remove(tripId),
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: tripKeys.detail(tripId) });
      await queryClient.invalidateQueries({ queryKey: tripKeys.lists() });
      await navigate(ROUTES.trips, { replace: true });
    },
  });

  return (
    <>
      <Button variant="danger" size="small" onClick={() => { setIsOpen(true); }}>
        Видалити
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        title="Видалити поїздку?"
        description={`Поїздку «${title}» буде видалено разом із планом, витратами й розрахунками. Цю дію не можна скасувати.`}
        confirmLabel="Видалити"
        isPending={removal.isPending}
        onConfirm={() => { removal.mutate(); }}
        onCancel={() => { setIsOpen(false); }}
      />
      {removal.error ? <FormAlert message={toApiError(removal.error).message} /> : null}
    </>
  );
}
