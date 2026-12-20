import { prisma } from "../db/prisma.js";

import { fromDbDate, toDbDate } from "./date.mapper.js";
import { idempotencyRepository } from "./idempotency.repository.js";

import type { Settlement, SettlementInput } from "@tripmates/shared";

interface SettlementRow {
  id: string;
  tripId: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  paidOn: Date;
  note: string | null;
  createdById: string;
  createdAt: Date;
}

export interface SettlementWrite {
  tripId: string;
  createdById: string;
  input: SettlementInput;
  key: string | undefined;
}

function toSettlement(row: SettlementRow): Settlement {
  return { ...row, paidOn: fromDbDate(row.paidOn), createdAt: row.createdAt.toISOString() };
}

export const settlementsRepository = {
  list: async (tripId: string): Promise<Settlement[]> => {
    const rows = await prisma.settlement.findMany({ where: { tripId }, orderBy: [{ paidOn: "desc" }, { createdAt: "desc" }] });
    return rows.map(toSettlement);
  },

  find: async (tripId: string, settlementId: string): Promise<Settlement | null> => {
    const row = await prisma.settlement.findFirst({ where: { id: settlementId, tripId } });
    return row ? toSettlement(row) : null;
  },

  create: ({ tripId, createdById, input, key }: SettlementWrite): Promise<Settlement | null> =>
    idempotencyRepository.createWithKey({ userId: createdById, key, resourceType: "settlement" }, async (tx) => {
      const row = await tx.settlement.create({ data: { ...input, paidOn: toDbDate(input.paidOn), tripId, createdById } });
      return { id: row.id, result: toSettlement(row) };
    }),

  remove: async (settlementId: string): Promise<void> => {
    await prisma.settlement.delete({ where: { id: settlementId } });
  },
};
