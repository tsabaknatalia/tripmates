import type { Currency } from "@tripmates/shared";

const LOCALE = "uk-UA";
const MINOR_UNITS = 100;

const dateFormatter = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const shortDateFormatter = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", timeZone: "UTC" });
const moneyFormatters = new Map<Currency, Intl.NumberFormat>();

function moneyFormatter(currency: Currency): Intl.NumberFormat {
  const cached = moneyFormatters.get(currency);
  if (cached) {
    return cached;
  }
  const created = new Intl.NumberFormat(LOCALE, { style: "currency", currency });
  moneyFormatters.set(currency, created);
  return created;
}

export function formatMoney(amount: number, currency: Currency): string {
  return moneyFormatter(currency).format(amount / MINOR_UNITS);
}

export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatDateRange(startDate: string, endDate: string): string {
  if (startDate === endDate) {
    return formatDate(startDate);
  }
  return `${shortDateFormatter.format(new Date(`${startDate}T00:00:00Z`))} — ${formatDate(endDate)}`;
}
