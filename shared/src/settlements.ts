import { z } from "zod";

import { amountSchema, idSchema, isoDateSchema, optionalTextSchema } from "./primitives.js";

export const settlementInputSchema = z
  .object({
    fromUserId: idSchema,
    toUserId: idSchema,
    amount: amountSchema,
    paidOn: isoDateSchema,
    note: optionalTextSchema(200),
  })
  .refine((settlement) => settlement.fromUserId !== settlement.toUserId, {
    error: "Платник і отримувач мають бути різними учасниками",
    path: ["toUserId"],
  });

export type SettlementInput = z.infer<typeof settlementInputSchema>;

export interface Settlement {
  id: string;
  tripId: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  paidOn: string;
  note: string | null;
  createdById: string;
  createdAt: string;
}

export interface MemberBalance {
  userId: string;
  paid: number;
  owed: number;
  net: number;
}

export interface Transfer {
  fromUserId: string;
  toUserId: string;
  amount: number;
}

export interface TripBalances {
  totalSpent: number;
  balances: MemberBalance[];
  transfers: Transfer[];
}
