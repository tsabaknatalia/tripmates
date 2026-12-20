import { describe, expect, it } from "vitest";

import { splitEvenly } from "../src/money.js";

describe("splitEvenly", () => {
  it("розподіляє залишок копійок на перших учасників і зберігає загальну суму", () => {
    const parts = splitEvenly(1000, 3);
    expect(parts).toEqual([334, 333, 333]);
    expect(parts.reduce((sum, part) => sum + part, 0)).toBe(1000);
  });

  it("дає нульові частки, коли учасників більше, ніж копійок", () => {
    expect(splitEvenly(2, 3)).toEqual([1, 1, 0]);
  });

  it("відхиляє нульову кількість частин і дробову суму", () => {
    expect(() => splitEvenly(100, 0)).toThrow(RangeError);
    expect(() => splitEvenly(10.5, 2)).toThrow(RangeError);
  });
});
