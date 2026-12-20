import { toApiError } from "@/shared/api";
import { todayIso } from "@/shared/lib";
import { Button, FormAlert } from "@/shared/ui";

import { useCreateSettlement } from "../model/useCreateSettlement";

import type { Transfer } from "@tripmates/shared";

export function RecordTransferButton({ tripId, transfer }: { tripId: string; transfer: Transfer }) {
  const createSettlement = useCreateSettlement(tripId);
  return (
    <>
      <Button
        variant="secondary"
        size="small"
        isLoading={createSettlement.isPending}
        onClick={() => { createSettlement.mutate({ ...transfer, paidOn: todayIso(), note: null }); }}
      >
        Позначити оплаченим
      </Button>
      {createSettlement.error ? <FormAlert message={toApiError(createSettlement.error).message} /> : null}
    </>
  );
}
