import { useMutation, useQueryClient } from "@tanstack/react-query";

import { settlementApi } from "@/entities/settlement";
import { tripKeys } from "@/entities/trip";
import { useIdempotencyKey } from "@/shared/lib";

import type { SettlementInput } from "@tripmates/shared";

export function useCreateSettlement(tripId: string) {
  const queryClient = useQueryClient();
  const idempotency = useIdempotencyKey();
  return useMutation({
    mutationFn: (input: SettlementInput) => settlementApi.create(tripId, input, idempotency.key),
    onSuccess: async () => {
      idempotency.renew();
      await queryClient.invalidateQueries({ queryKey: tripKeys.scope(tripId) });
    },
  });
}
