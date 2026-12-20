import { toMoneyInput } from "@/shared/lib";

import type { ExpenseFormValues } from "./expenseFormSchema";
import type { Expense, Member } from "@tripmates/shared";

interface FormDefaultsInput {
  expense: Expense | undefined;
  members: readonly Member[];
  viewerId: string;
  today: string;
}

function shareRows(members: readonly Member[], expense: Expense | undefined) {
  const amounts = new Map(expense?.shares.map((share) => [share.userId, share.amount]));
  return members.map((member) => {
    const amount = amounts.get(member.userId);
    return { userId: member.userId, amount: amount === undefined ? "" : toMoneyInput(amount) };
  });
}

export function toExpenseFormValues({ expense, members, viewerId, today }: FormDefaultsInput): ExpenseFormValues {
  const shares = shareRows(members, expense);
  if (!expense) {
    const participantIds = members.map((member) => member.userId);
    return { title: "", amount: "", category: "food", spentOn: today, paidById: viewerId, splitMode: "equal", participantIds, shares };
  }
  return {
    title: expense.title,
    amount: toMoneyInput(expense.amount),
    category: expense.category,
    spentOn: expense.spentOn,
    paidById: expense.paidById,
    splitMode: expense.splitMode,
    participantIds: expense.shares.map((share) => share.userId),
    shares,
  };
}
