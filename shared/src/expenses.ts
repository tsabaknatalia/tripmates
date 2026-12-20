import { z } from "zod";

import { amountSchema, idSchema, isoDateSchema, requiredTextSchema } from "./primitives.js";

export const EXPENSE_CATEGORIES = ["food", "transport", "lodging", "tickets", "shopping", "other"] as const;
export const SPLIT_MODES = ["equal", "exact"] as const;

const hasUniqueValues = (values: string[]) => new Set(values).size === values.length;

const shareSchema = z.object({
  userId: idSchema,
  amount: z.int({ error: "Частка має бути цілим числом копійок" }).min(0, { error: "Частка не може бути відʼємною" }),
});

const expenseBaseShape = {
  title: requiredTextSchema(2, 100),
  amount: amountSchema,
  category: z.enum(EXPENSE_CATEGORIES, { error: "Оберіть категорію зі списку" }),
  spentOn: isoDateSchema,
  paidById: idSchema,
};

const equalSplitSchema = z.object({
  ...expenseBaseShape,
  splitMode: z.literal("equal"),
  participantIds: z
    .array(idSchema)
    .min(1, { error: "Оберіть хоча б одного учасника" })
    .refine(hasUniqueValues, { error: "Учасники не можуть повторюватися" }),
});

const exactSplitSchema = z
  .object({
    ...expenseBaseShape,
    splitMode: z.literal("exact"),
    shares: z
      .array(shareSchema)
      .min(1, { error: "Додайте хоча б одну частку" })
      .refine((shares) => hasUniqueValues(shares.map((share) => share.userId)), {
        error: "Учасники не можуть повторюватися",
      }),
  })
  .refine((expense) => expense.shares.reduce((sum, share) => sum + share.amount, 0) === expense.amount, {
    error: "Сума часток має дорівнювати сумі витрати",
    path: ["shares"],
  });

export const expenseInputSchema = z.discriminatedUnion("splitMode", [equalSplitSchema, exactSplitSchema]);

export const expenseListQuerySchema = z.object({
  category: z.enum(EXPENSE_CATEGORIES).optional(),
  paidById: idSchema.optional(),
});

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];
export type SplitMode = (typeof SPLIT_MODES)[number];
export type ExpenseShare = z.infer<typeof shareSchema>;
export type ExpenseInput = z.infer<typeof expenseInputSchema>;
export type ExpenseListQuery = z.infer<typeof expenseListQuerySchema>;

export interface Expense {
  id: string;
  tripId: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  spentOn: string;
  paidById: string;
  splitMode: SplitMode;
  shares: ExpenseShare[];
  createdById: string;
  createdAt: string;
}
