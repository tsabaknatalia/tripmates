import { CURRENCIES, TRIP_STATUSES, tripInputSchema, type TripDetails } from "@tripmates/shared";
import { z } from "zod";

import { parseOptionalMoneyInput, toMoneyInput } from "@/shared/lib";

export const tripFormSchema = z
  .object({
    title: z.string(),
    destination: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    budget: z.string(),
    currency: z.enum(CURRENCIES),
    status: z.enum(TRIP_STATUSES),
    description: z.string(),
  })
  .transform((values) => ({
    ...values,
    budget: parseOptionalMoneyInput(values.budget),
    description: values.description === "" ? null : values.description,
  }))
  .pipe(tripInputSchema);

export type TripFormValues = z.input<typeof tripFormSchema>;
export type TripFormOutput = z.output<typeof tripFormSchema>;

export const TRIP_FORM_FIELDS = ["title", "destination", "startDate", "endDate", "budget", "currency", "status", "description"] as const;

export const EMPTY_TRIP_FORM: TripFormValues = {
  title: "",
  destination: "",
  startDate: "",
  endDate: "",
  budget: "",
  currency: "UAH",
  status: "planned",
  description: "",
};

export function toTripFormValues(trip: TripDetails): TripFormValues {
  return {
    title: trip.title,
    destination: trip.destination,
    startDate: trip.startDate,
    endDate: trip.endDate,
    budget: toMoneyInput(trip.budget),
    currency: trip.currency,
    status: trip.status,
    description: trip.description ?? "",
  };
}
