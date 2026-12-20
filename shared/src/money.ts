export function splitEvenly(total: number, parts: number): number[] {
  if (!Number.isInteger(total) || !Number.isInteger(parts) || parts <= 0) {
    throw new RangeError("Сума та кількість частин мають бути цілими, частин має бути більше нуля");
  }
  const base = Math.floor(total / parts);
  const remainder = total - base * parts;
  return Array.from({ length: parts }, (_, index) => (index < remainder ? base + 1 : base));
}
