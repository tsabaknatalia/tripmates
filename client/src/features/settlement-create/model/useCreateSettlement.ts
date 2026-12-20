import { useMutation, useQueryClient } from "@tanstack/react-query";

import { settlementApi } from "@/entities/settlement";
import { tripKeys } from "@/entities/trip";

import type { SettlementInput } from "@tripmates/shared";

export function useCreateSettlement(tripId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: SettlementInput) => settlementApi.create(tripId, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripKeys.scope(tripId) }),
  });
}
