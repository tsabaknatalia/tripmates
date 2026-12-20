import { describe, expect, it } from "vitest";

import { parseMoneyInput, parseOptionalMoneyInput, toMoneyInput } from "./money";

describe("parseMoneyInput", () => {
  it("переводить гривні з крапкою, комою та пробілами в копійки без похибки float", () => {
    expect(parseMoneyInput("12.5")).toBe(1250);
    expect(parseMoneyInput("1 234,07")).toBe(123_407);
    expect(parseMoneyInput("0.1")).toBe(10);
    expect(parseMoneyInput("19.99")).toBe(1999);
  });

  it("повертає NaN для трьох знаків після коми, відʼємних і нечислових значень", () => {
    expect(parseMoneyInput("1.005")).toBeNaN();
    expect(parseMoneyInput("-5")).toBeNaN();
    expect(parseMoneyInput("abc")).toBeNaN();
    expect(parseMoneyInput("")).toBeNaN();
  });

  it("порожнє необовʼязкове поле дає null", () => {
    expect(parseOptionalMoneyInput("  ")).toBeNull();
  });
});

describe("toMoneyInput", () => {
  it("відтворює значення для редагування форми", () => {
    expect(toMoneyInput(123_407)).toBe("1234.07");
    expect(toMoneyInput(5000)).toBe("50");
    expect(toMoneyInput(null)).toBe("");
  });
});
