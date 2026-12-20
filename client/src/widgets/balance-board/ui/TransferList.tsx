import { RecordTransferButton } from "@/features/settlement-create";
import { formatMoney } from "@/shared/lib";

import styles from "./BalanceBoard.module.css";

import type { Currency, Transfer } from "@tripmates/shared";

interface TransferListProps {
  tripId: string;
  transfers: Transfer[];
  currency: Currency;
  nameOf: (userId: string) => string;
}

export function TransferList({ tripId, transfers, currency, nameOf }: TransferListProps) {
  if (transfers.length === 0) {
    return <p className={styles.muted}>Усі розрахунки закрито - ніхто нікому не винен.</p>;
  }
  return (
    <ul className={styles.list}>
      {transfers.map((transfer) => (
        <li key={`${transfer.fromUserId}-${transfer.toUserId}`} className={styles.item}>
          <span>
            <strong>{nameOf(transfer.fromUserId)}</strong> → <strong>{nameOf(transfer.toUserId)}</strong>: {formatMoney(transfer.amount, currency)}
          </span>
          <RecordTransferButton tripId={tripId} transfer={transfer} />
        </li>
      ))}
    </ul>
  );
}
