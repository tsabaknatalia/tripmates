import { prisma } from "../db/prisma.js";

import { fromDbDate, toDbDate } from "./date.mapper.js";
import { idempotencyRepository } from "./idempotency.repository.js";

import type { Expense, ExpenseCategory, ExpenseInput, ExpenseListQuery, ExpenseShare, SplitMode } from "@tripmates/shared";

interface ExpenseRow {
  id: string;
  tripId: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  spentOn: Date;
  paidById: string;
  splitMode: SplitMode;
  createdById: string;
  createdAt: Date;
  shares: ExpenseShare[];
}

export interface ExpenseWrite {
  tripId: string;
  input: ExpenseInput;
  shares: ExpenseShare[];
}

const sharesInclude = { shares: { select: { userId: true, amount: true }, orderBy: { userId: "asc" } } } as const;

function toExpense(row: ExpenseRow): Expense {
  return {
    id: row.id,
    tripId: row.tripId,
    title: row.title,
    amount: row.amount,
    category: row.category,
    spentOn: fromDbDate(row.spentOn),
    paidById: row.paidById,
    splitMode: row.splitMode,
    shares: row.shares,
    createdById: row.createdById,
    createdAt: row.createdAt.toISOString(),
  };
}

function toExpenseData({ input }: ExpenseWrite) {
  return {
    title: input.title,
    amount: input.amount,
    category: input.category,
    spentOn: toDbDate(input.spentOn),
    paidById: input.paidById,
    splitMode: input.splitMode,
  };
}

function toShareRows(expenseId: string, { tripId, shares }: ExpenseWrite) {
  return shares.map((share) => ({ expenseId, tripId, userId: share.userId, amount: share.amount }));
}

export const expensesRepository = {
  list: async (tripId: string, query: ExpenseListQuery): Promise<Expense[]> => {
    const rows = await prisma.expense.findMany({
      where: { tripId, ...(query.category ? { category: query.category } : {}), ...(query.paidById ? { paidById: query.paidById } : {}) },
      include: sharesInclude,
      orderBy: [{ spentOn: "desc" }, { createdAt: "desc" }],
    });
    return rows.map(toExpense);
  },

  find: async (tripId: string, expenseId: string): Promise<Expense | null> => {
    const row = await prisma.expense.findFirst({ where: { id: expenseId, tripId }, include: sharesInclude });
    return row ? toExpense(row) : null;
  },

  create: (write: ExpenseWrite, createdById: string, key: string | undefined): Promise<Expense | null> =>
    idempotencyRepository.createWithKey({ userId: createdById, key, resourceType: "expense" }, async (tx) => {
      const { id } = await tx.expense.create({ data: { ...toExpenseData(write), tripId: write.tripId, createdById } });
      await tx.expenseShare.createMany({ data: toShareRows(id, write) });
      return { id, result: toExpense(await tx.expense.findUniqueOrThrow({ where: { id }, include: sharesInclude })) };
    }),

  update: (expenseId: string, write: ExpenseWrite): Promise<Expense> =>
    prisma.$transaction(async (tx) => {
      await tx.expense.update({ where: { id: expenseId }, data: toExpenseData(write) });
      await tx.expenseShare.deleteMany({ where: { expenseId } });
      await tx.expenseShare.createMany({ data: toShareRows(expenseId, write) });
      return toExpense(await tx.expense.findUniqueOrThrow({ where: { id: expenseId }, include: sharesInclude }));
    }),

  remove: async (expenseId: string): Promise<void> => {
    await prisma.expense.delete({ where: { id: expenseId } });
  },
};
