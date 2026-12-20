import { describe, expect, it } from "vitest";

import { passwordSchema } from "../src/auth.js";
import { expenseInputSchema } from "../src/expenses.js";
import { settlementInputSchema } from "../src/settlements.js";
import { tripInputSchema } from "../src/trips.js";

const ANNA = "0b6b5c9e-3f1a-4c2d-9e8f-1a2b3c4d5e6f";
const BOHDAN = "1c7c6d0f-4a2b-4d3e-8f9a-2b3c4d5e6f70";

const baseExpense = {
  title: "Вечеря",
  amount: 1000,
  category: "food",
  spentOn: "2026-07-02",
  paidById: ANNA,
} as const;

const firstIssuePath = (result: { success: boolean; error?: { issues: { path: PropertyKey[] }[] } }) =>
  result.error?.issues[0]?.path.join(".");

describe("tripInputSchema", () => {
  const trip = {
    title: "Карпати",
    destination: "Ворохта",
    startDate: "2026-07-01",
    endDate: "2026-07-05",
    budget: null,
    currency: "UAH",
    status: "planned",
    description: "",
  };

  it("приймає поїздку в один день і перетворює порожній опис на null", () => {
    const result = tripInputSchema.parse({ ...trip, endDate: trip.startDate });
    expect(result.description).toBeNull();
  });

  it("відхиляє дату завершення раніше дати початку з помилкою на полі endDate", () => {
    const result = tripInputSchema.safeParse({ ...trip, endDate: "2026-06-30" });
    expect(result.success).toBe(false);
    expect(firstIssuePath(result)).toBe("endDate");
  });
});

describe("expenseInputSchema", () => {
  it("приймає точний поділ, коли сума часток дорівнює сумі витрати", () => {
    const shares = [
      { userId: ANNA, amount: 600 },
      { userId: BOHDAN, amount: 400 },
    ];
    expect(expenseInputSchema.safeParse({ ...baseExpense, splitMode: "exact", shares }).success).toBe(true);
  });

  it("відхиляє точний поділ, де частки не сходяться на одну копійку", () => {
    const shares = [
      { userId: ANNA, amount: 600 },
      { userId: BOHDAN, amount: 399 },
    ];
    const result = expenseInputSchema.safeParse({ ...baseExpense, splitMode: "exact", shares });
    expect(firstIssuePath(result)).toBe("shares");
  });

  it("відхиляє рівний поділ з повтореним учасником і порожнім списком", () => {
    const duplicated = expenseInputSchema.safeParse({ ...baseExpense, splitMode: "equal", participantIds: [ANNA, ANNA] });
    const empty = expenseInputSchema.safeParse({ ...baseExpense, splitMode: "equal", participantIds: [] });
    expect(duplicated.success).toBe(false);
    expect(empty.success).toBe(false);
  });

  it("відхиляє нульову та дробову суму", () => {
    const zero = expenseInputSchema.safeParse({ ...baseExpense, amount: 0, splitMode: "equal", participantIds: [ANNA] });
    const fraction = expenseInputSchema.safeParse({ ...baseExpense, amount: 10.5, splitMode: "equal", participantIds: [ANNA] });
    expect(zero.success).toBe(false);
    expect(fraction.success).toBe(false);
  });
});

describe("settlementInputSchema і passwordSchema", () => {
  it("забороняє переказ самому собі", () => {
    const result = settlementInputSchema.safeParse({
      fromUserId: ANNA,
      toUserId: ANNA,
      amount: 100,
      paidOn: "2026-07-06",
      note: null,
    });
    expect(firstIssuePath(result)).toBe("toUserId");
  });

  it("вимагає літеру й цифру та обмежує довжину межею bcrypt", () => {
    expect(passwordSchema.safeParse("12345678").success).toBe(false);
    expect(passwordSchema.safeParse("password").success).toBe(false);
    expect(passwordSchema.safeParse("пароль123").success).toBe(true);
    expect(passwordSchema.safeParse(`a1${"x".repeat(71)}`).success).toBe(false);
  });
});
