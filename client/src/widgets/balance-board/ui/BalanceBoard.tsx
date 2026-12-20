import { createMemberLookup } from "@/entities/member";
import { BalanceTable, useBalancesQuery } from "@/entities/settlement";
import { SettlementForm } from "@/features/settlement-create";
import { cx, formatMoney } from "@/shared/lib";
import { Card, ErrorState, Skeleton } from "@/shared/ui";

import styles from "./BalanceBoard.module.css";
import { SettlementHistory } from "./SettlementHistory";
import { TransferList } from "./TransferList";

import type { TripDetails } from "@tripmates/shared";

export function BalanceBoard({ trip }: { trip: TripDetails }) {
  const { data, error, isPending, refetch } = useBalancesQuery(trip.id);
  const nameOf = createMemberLookup(trip.members);

  if (isPending) {
    return <Skeleton height="16rem" />;
  }
  if (error) {
    return <ErrorState error={error} onRetry={() => void refetch()} />;
  }
  return (
    <div className={cx(styles.layout, "motion-stagger")}>
      <Card as="section" className={styles.wide} aria-labelledby="balances-heading">
        <h2 id="balances-heading" className={styles.heading}>
          Баланси учасників
        </h2>
        <p className={styles.total}>Усього витрат: {formatMoney(data.totalSpent, trip.currency)}</p>
        <BalanceTable balances={data.balances} currency={trip.currency} nameOf={nameOf} />
      </Card>
      <Card as="section" aria-labelledby="transfers-heading">
        <h2 id="transfers-heading" className={styles.heading}>
          Хто кому переказує
        </h2>
        <TransferList tripId={trip.id} transfers={data.transfers} currency={trip.currency} nameOf={nameOf} />
      </Card>
      <Card as="section" aria-labelledby="settlement-form-heading">
        <h2 id="settlement-form-heading" className={styles.heading}>
          Записати інший переказ
        </h2>
        <SettlementForm trip={trip} />
      </Card>
      <Card as="section" className={styles.wide} aria-labelledby="history-heading">
        <h2 id="history-heading" className={styles.heading}>
          Історія переказів
        </h2>
        <SettlementHistory trip={trip} nameOf={nameOf} />
      </Card>
    </div>
  );
}
