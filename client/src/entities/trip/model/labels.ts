import type { BadgeTone } from "@/shared/ui";
import type { Currency, TripStatus } from "@tripmates/shared";

export const TRIP_STATUS_LABELS: Record<TripStatus, string> = {
  planned: "Запланована",
  completed: "Завершена",
  cancelled: "Скасована",
};

export const TRIP_STATUS_TONES: Record<TripStatus, BadgeTone> = {
  planned: "info",
  completed: "success",
  cancelled: "neutral",
};

export const CURRENCY_LABELS: Record<Currency, string> = {
  UAH: "Гривня (₴)",
  EUR: "Євро (€)",
  USD: "Долар США ($)",
  PLN: "Злотий (zł)",
};
