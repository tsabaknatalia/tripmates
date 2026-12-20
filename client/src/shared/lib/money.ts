const MONEY_INPUT_PATTERN = /^\d{1,9}([.,]\d{1,2})?$/;
const MINOR_UNITS = 100;

export function parseMoneyInput(value: string): number {
  const normalized = value.replace(/\s/g, "");
  if (!MONEY_INPUT_PATTERN.test(normalized)) {
    return Number.NaN;
  }
  const [whole = "0", fraction = ""] = normalized.split(/[.,]/);
  return Number(whole) * MINOR_UNITS + Number(fraction.padEnd(2, "0"));
}

export function parseOptionalMoneyInput(value: string): number | null {
  return value.trim() === "" ? null : parseMoneyInput(value);
}

export function toMoneyInput(amount: number | null): string {
  if (amount === null) {
    return "";
  }
  const whole = Math.floor(amount / MINOR_UNITS);
  const fraction = amount % MINOR_UNITS;
  return fraction === 0 ? String(whole) : `${String(whole)}.${String(fraction).padStart(2, "0")}`;
}
