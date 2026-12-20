import { daysBetween, pluralizeDays } from "@/shared/lib";

import type { TripStatus } from "@tripmates/shared";

interface CountdownInput {
  startDate: string;
  endDate: string;
  status: TripStatus;
  today: string;
}

export function describeCountdown({ startDate, endDate, status, today }: CountdownInput): string {
  if (status === "cancelled") {
    return "Поїздку скасовано";
  }
  const daysToStart = daysBetween(today, startDate);
  if (daysToStart > 0) {
    return `До поїздки ${String(daysToStart)} ${pluralizeDays(daysToStart)}`;
  }
  if (daysBetween(today, endDate) >= 0) {
    return "Поїздка триває";
  }
  return "Поїздка завершилась";
}
