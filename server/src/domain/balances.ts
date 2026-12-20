import type { ExpenseShare, MemberBalance, Transfer } from "@tripmates/shared";

export interface ExpenseFact {
  paidById: string;
  amount: number;
  shares: ExpenseShare[];
}

export interface SettlementFact {
  fromUserId: string;
  toUserId: string;
  amount: number;
}

interface Position {
  userId: string;
  amount: number;
}

type Ledger = Map<string, MemberBalance>;

function entryOf(ledger: Ledger, userId: string): MemberBalance {
  const existing = ledger.get(userId);
  if (existing) {
    return existing;
  }
  const created = { userId, paid: 0, owed: 0, net: 0 };
  ledger.set(userId, created);
  return created;
}

function applyExpense(ledger: Ledger, expense: ExpenseFact) {
  const payer = entryOf(ledger, expense.paidById);
  payer.paid += expense.amount;
  payer.net += expense.amount;
  for (const share of expense.shares) {
    const debtor = entryOf(ledger, share.userId);
    debtor.owed += share.amount;
    debtor.net -= share.amount;
  }
}

function applySettlement(ledger: Ledger, settlement: SettlementFact) {
  entryOf(ledger, settlement.fromUserId).net += settlement.amount;
  entryOf(ledger, settlement.toUserId).net -= settlement.amount;
}

export function computeBalances(memberIds: string[], expenses: ExpenseFact[], settlements: SettlementFact[]): MemberBalance[] {
  const ledger: Ledger = new Map();
  memberIds.forEach((userId) => entryOf(ledger, userId));
  expenses.forEach((expense) => {
    applyExpense(ledger, expense);
  });
  settlements.forEach((settlement) => {
    applySettlement(ledger, settlement);
  });
  return [...ledger.values()];
}

function byAmountDesc(left: Position, right: Position): number {
  return right.amount - left.amount || left.userId.localeCompare(right.userId);
}

function positions(balances: MemberBalance[], sign: 1 | -1): Position[] {
  return balances
    .filter((balance) => balance.net * sign > 0)
    .map((balance) => ({ userId: balance.userId, amount: balance.net * sign }))
    .sort(byAmountDesc);
}

function settleDebtor(debtor: Position, creditors: Position[]): Transfer[] {
  const transfers: Transfer[] = [];
  let remaining = debtor.amount;
  for (const creditor of creditors) {
    const amount = Math.min(creditor.amount, remaining);
    if (amount > 0) {
      transfers.push({ fromUserId: debtor.userId, toUserId: creditor.userId, amount });
      creditor.amount -= amount;
      remaining -= amount;
    }
  }
  return transfers;
}

export function suggestTransfers(balances: MemberBalance[]): Transfer[] {
  const creditors = positions(balances, 1);
  return positions(balances, -1).flatMap((debtor) => settleDebtor(debtor, creditors));
}
