import { describe, expect, it } from "vitest";

import { buildShares, findForeignParticipants } from "../src/domain/expense-shares.js";

const base = { title: "Таксі", category: "transport", spentOn: "2026-07-01", paidById: "anna" } as const;

describe("buildShares", () => {
  it("рівний поділ віддає залишок копійки першим учасникам", () => {
    const shares = buildShares({ ...base, amount: 100, splitMode: "equal", participantIds: ["anna", "bohdan", "olena"] });
    expect(shares).toEqual([
      { userId: "anna", amount: 34 },
      { userId: "bohdan", amount: 33 },
      { userId: "olena", amount: 33 },
    ]);
  });

  it("точний поділ зберігає частки без змін", () => {
    const exact = [
      { userId: "anna", amount: 70 },
      { userId: "bohdan", amount: 30 },
    ];
    expect(buildShares({ ...base, amount: 100, splitMode: "exact", shares: exact })).toEqual(exact);
  });
});

describe("findForeignParticipants", () => {
  it("повертає учасників частки, яких немає серед учасників поїздки", () => {
    const input = { ...base, amount: 100, splitMode: "equal", participantIds: ["anna", "stranger"] } as const;
    expect(findForeignParticipants({ ...input, participantIds: [...input.participantIds] }, new Set(["anna"]))).toEqual([
      "stranger",
    ]);
  });
});
