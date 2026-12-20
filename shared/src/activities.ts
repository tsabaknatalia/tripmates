import { z } from "zod";

import { isoDateSchema, optionalTextSchema, requiredTextSchema } from "./primitives.js";

export const ACTIVITY_CATEGORIES = ["sightseeing", "food", "transport", "lodging", "leisure", "other"] as const;

export const activityInputSchema = z.object({
  title: requiredTextSchema(2, 100),
  date: isoDateSchema,
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, { error: "Вкажіть час у форматі ГГ:ХХ" })
    .nullable(),
  location: optionalTextSchema(120),
  notes: optionalTextSchema(500),
  category: z.enum(ACTIVITY_CATEGORIES, { error: "Оберіть категорію зі списку" }),
});

export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];
export type ActivityInput = z.infer<typeof activityInputSchema>;

export interface Activity {
  id: string;
  tripId: string;
  title: string;
  date: string;
  time: string | null;
  location: string | null;
  notes: string | null;
  category: ActivityCategory;
  createdById: string;
  createdAt: string;
}
