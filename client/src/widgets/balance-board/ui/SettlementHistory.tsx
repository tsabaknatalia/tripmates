import { selectSessionUser, useSessionStore } from "@/entities/session";
import { useSettlementsQuery } from "@/entities/settlement";
import { DeleteSettlementButton } from "@/features/settlement-delete";
import { canModifyRecord, formatDate, formatMoney } from "@/shared/lib";
import { ErrorState, Skeleton } from "@/shared/ui";

import styles from "./BalanceBoard.module.css";

import type { TripDetails } from "@tripmates/shared";

export function SettlementHistory({ trip, nameOf }: { trip: TripDetails; nameOf: (userId: string) => string }) {
  const viewer = useSessionStore(selectSessionUser);
  const { data, error, isPending, refetch } = useSettlementsQuery(trip.id);
  if (isPending) {
    return <Skeleton height="6rem" />;
  }
  if (error) {
    return <ErrorState error={error} onRetry={() => void refetch()} />;
  }
  if (data.length === 0) {
    return <p className={styles.muted}>Переказів ще не записано.</p>;
  }
  return (
    <ul className={styles.list}>
      {data.map((settlement) => (
        <li key={settlement.id} className={styles.item}>
          <span>
            {formatDate(settlement.paidOn)}: {nameOf(settlement.fromUserId)} → {nameOf(settlement.toUserId)},{" "}
            {formatMoney(settlement.amount, trip.currency)}
            {settlement.note ? ` (${settlement.note})` : ""}
          </span>
          {canModifyRecord({ authorId: settlement.createdById, viewerId: viewer?.id, isOwner: trip.myRole === "owner" }) ? (
            <DeleteSettlementButton settlement={settlement} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}
