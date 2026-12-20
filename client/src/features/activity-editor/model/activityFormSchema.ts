import { ACTIVITY_CATEGORIES, activityInputSchema, type Activity } from "@tripmates/shared";
import { z } from "zod";

export const activityFormSchema = z
  .object({
    title: z.string(),
    date: z.string(),
    time: z.string(),
    location: z.string(),
    notes: z.string(),
    category: z.enum(ACTIVITY_CATEGORIES),
  })
  .transform((values) => ({
    ...values,
    time: values.time === "" ? null : values.time,
    location: values.location === "" ? null : values.location,
    notes: values.notes === "" ? null : values.notes,
  }))
  .pipe(activityInputSchema);

export type ActivityFormValues = z.input<typeof activityFormSchema>;
export type ActivityFormOutput = z.output<typeof activityFormSchema>;

export const ACTIVITY_FORM_FIELDS = ["title", "date", "time", "location", "notes", "category"] as const;

export function toActivityFormValues(activity: Activity | undefined, fallbackDate: string): ActivityFormValues {
  if (!activity) {
    return { title: "", date: fallbackDate, time: "", location: "", notes: "", category: "sightseeing" };
  }
  return {
    title: activity.title,
    date: activity.date,
    time: activity.time ?? "",
    location: activity.location ?? "",
    notes: activity.notes ?? "",
    category: activity.category,
  };
}
