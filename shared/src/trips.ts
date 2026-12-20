import { z } from "zod";

import {
  MAX_AMOUNT,
  currencySchema,
  isoDateSchema,
  optionalTextSchema,
  pageSchema,
  pageSizeSchema,
  requiredTextSchema,
  type Currency,
} from "./primitives.js";

import type { Member, MemberRole } from "./members.js";

export const TRIP_STATUSES = ["planned", "completed", "cancelled"] as const;
export const TRIP_SORT_FIELDS = ["startDate", "title", "createdAt"] as const;
export const SORT_ORDERS = ["asc", "desc"] as const;
export const TRIPS_PAGE_SIZE = 9;

export const tripStatusSchema = z.enum(TRIP_STATUSES, { error: "Оберіть статус зі списку" });

export const tripInputSchema = z
  .object({
    title: requiredTextSchema(3, 80),
    destination: requiredTextSchema(2, 80),
    startDate: isoDateSchema,
    endDate: isoDateSchema,
    budget: z
      .int({ error: "Вкажіть коректний бюджет, наприклад 15000 або 15000.50" })
      .min(0, { error: "Бюджет не може бути відʼємним" })
      .max(MAX_AMOUNT, { error: "Бюджет завеликий" })
      .nullable(),
    currency: currencySchema,
    status: tripStatusSchema,
    description: optionalTextSchema(1000),
  })
  .refine((trip) => trip.endDate >= trip.startDate, {
    error: "Дата завершення не може бути раніше дати початку",
    path: ["endDate"],
  });

export const tripListQuerySchema = z.object({
  search: z.string().trim().max(80).optional(),
  status: tripStatusSchema.optional(),
  sortBy: z.enum(TRIP_SORT_FIELDS).default("startDate"),
  order: z.enum(SORT_ORDERS).default("asc"),
  page: pageSchema,
  pageSize: pageSizeSchema(TRIPS_PAGE_SIZE),
});

export type TripStatus = z.infer<typeof tripStatusSchema>;
export type TripInput = z.infer<typeof tripInputSchema>;
export type TripFormValues = z.input<typeof tripInputSchema>;
export type TripListQuery = z.infer<typeof tripListQuerySchema>;
export type TripSortField = (typeof TRIP_SORT_FIELDS)[number];
export type SortOrder = (typeof SORT_ORDERS)[number];

export interface TripSummary {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number | null;
  currency: Currency;
  status: TripStatus;
  memberCount: number;
  totalSpent: number;
  myRole: MemberRole;
}

export interface TripDetails extends TripSummary {
  description: string | null;
  ownerId: string;
  members: Member[];
  createdAt: string;
  updatedAt: string;
}
