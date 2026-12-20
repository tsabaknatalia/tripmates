import { settlementInputSchema, type SettlementInput } from "@tripmates/shared";
import { z } from "zod";

import { parseMoneyInput } from "@/shared/lib";

export const settlementFormSchema = z
  .object({
    fromUserId: z.string(),
    toUserId: z.string(),
    amount: z.string(),
    paidOn: z.string(),
    note: z.string(),
  })
  .transform((values) => ({
    ...values,
    amount: parseMoneyInput(values.amount),
    note: values.note === "" ? null : values.note,
  }))
  .pipe(settlementInputSchema);

export type SettlementFormValues = z.input<typeof settlementFormSchema>;
export type SettlementFormOutput = SettlementInput;

export const SETTLEMENT_FORM_FIELDS = ["fromUserId", "toUserId", "amount", "paidOn", "note"] as const;
