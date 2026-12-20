import { fromDbDate } from "./date.mapper.js";
import { toMember } from "./members.repository.js";

import type { Currency, MemberRole, TripDetails, TripStatus, TripSummary } from "@tripmates/shared";

interface TripRow {
  id: string;
  title: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  budget: number | null;
  currency: Currency;
  status: TripStatus;
}

interface TripDetailsRow extends TripRow {
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  members: Parameters<typeof toMember>[0][];
}

interface SummaryExtras {
  memberCount: number;
  totalSpent: number;
  myRole: MemberRole;
}

export function toTripSummary(row: TripRow, extras: SummaryExtras): TripSummary {
  return {
    id: row.id,
    title: row.title,
    destination: row.destination,
    startDate: fromDbDate(row.startDate),
    endDate: fromDbDate(row.endDate),
    budget: row.budget,
    currency: row.currency,
    status: row.status,
    ...extras,
  };
}

export function toTripDetails(row: TripDetailsRow, viewerId: string, totalSpent: number): TripDetails {
  const members = row.members.map(toMember);
  const owner = members.find((member) => member.role === "owner");
  const myRole = members.find((member) => member.userId === viewerId)?.role ?? "member";
  return {
    ...toTripSummary(row, { memberCount: members.length, totalSpent, myRole }),
    description: row.description,
    ownerId: owner?.userId ?? "",
    members,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}
