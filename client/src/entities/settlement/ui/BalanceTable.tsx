import { formatMoney } from "@/shared/lib";

import styles from "./BalanceTable.module.css";

import type { Currency, MemberBalance } from "@tripmates/shared";

interface BalanceTableProps {
  balances: MemberBalance[];
  currency: Currency;
  nameOf: (userId: string) => string;
}

function netClass(net: number): string | undefined {
  if (net > 0) {
    return styles.positive;
  }
  return net < 0 ? styles.negative : undefined;
}

export function BalanceTable({ balances, currency, nameOf }: BalanceTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <caption className="visually-hidden">Баланс кожного учасника</caption>
        <thead>
          <tr>
            <th scope="col">Учасник</th>
            <th scope="col">Заплатив</th>
            <th scope="col">Його частка</th>
            <th scope="col">Баланс</th>
          </tr>
        </thead>
        <tbody>
          {balances.map((balance) => (
            <tr key={balance.userId}>
              <th scope="row">{nameOf(balance.userId)}</th>
              <td>{formatMoney(balance.paid, currency)}</td>
              <td>{formatMoney(balance.owed, currency)}</td>
              <td className={netClass(balance.net)}>{formatMoney(balance.net, currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
