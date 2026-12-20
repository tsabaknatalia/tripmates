import { useQueryClient } from "@tanstack/react-query";

import { settlementApi } from "@/entities/settlement";
import { tripKeys } from "@/entities/trip";
import { ConfirmActionButton } from "@/shared/ui";

import type { Settlement } from "@tripmates/shared";

export function DeleteSettlementButton({ settlement }: { settlement: Settlement }) {
  const queryClient = useQueryClient();

  const removeSettlement = async () => {
    await settlementApi.remove(settlement.tripId, settlement.id);
    await queryClient.invalidateQueries({ queryKey: tripKeys.scope(settlement.tripId) });
  };

  return (
    <ConfirmActionButton
      label="Скасувати"
      title="Скасувати запис переказу?"
      description="Запис буде видалено, а баланси повернуться до стану без цього переказу."
      confirmLabel="Видалити запис"
      action={removeSettlement}
    />
  );
}
