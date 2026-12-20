const DAY_MS = 86_400_000;
const ISO_DATE_LENGTH = 10;

export function todayIso(now: Date = new Date()): string {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, ISO_DATE_LENGTH);
}

export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / DAY_MS);
}

export function pluralizeDays(count: number): string {
  const lastTwo = Math.abs(count) % 100;
  const last = lastTwo % 10;
  if (lastTwo >= 11 && lastTwo <= 14) {
    return "днів";
  }
  if (last === 1) {
    return "день";
  }
  return last >= 2 && last <= 4 ? "дні" : "днів";
}
