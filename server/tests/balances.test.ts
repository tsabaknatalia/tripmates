import { describe, expect, it } from "vitest";

import { computeBalances, suggestTransfers } from "../src/domain/balances.js";

const net = (balances: ReturnType<typeof computeBalances>) =>
  Object.fromEntries(balances.map((balance) => [balance.userId, balance.net]));

describe("computeBalances", () => {
  it("платник отримує в плюс суму витрати мінус власну частку", () => {
    const balances = computeBalances(
      ["anna", "bohdan", "olena"],
      [
        {
          paidById: "anna",
          amount: 900,
          shares: [
            { userId: "anna", amount: 300 },
            { userId: "bohdan", amount: 300 },
            { userId: "olena", amount: 300 },
          ],
        },
      ],
      [],
    );
    expect(net(balances)).toEqual({ anna: 600, bohdan: -300, olena: -300 });
    expect(balances.reduce((sum, balance) => sum + balance.net, 0)).toBe(0);
  });

  it("розрахунок зменшує борг платника й вимога отримувача", () => {
    const balances = computeBalances(
      ["anna", "bohdan"],
      [{ paidById: "anna", amount: 1000, shares: [{ userId: "bohdan", amount: 1000 }] }],
      [{ fromUserId: "bohdan", toUserId: "anna", amount: 400 }],
    );
    expect(net(balances)).toEqual({ anna: 600, bohdan: -600 });
  });
});

describe("suggestTransfers", () => {
  it("після всіх переказів баланс кожного нульовий, переказів не більше ніж учасників мінус один", () => {
    const balances = [
      { userId: "anna", paid: 0, owed: 0, net: 700 },
      { userId: "bohdan", paid: 0, owed: 0, net: 300 },
      { userId: "olena", paid: 0, owed: 0, net: -600 },
      { userId: "petro", paid: 0, owed: 0, net: -400 },
    ];
    const transfers = suggestTransfers(balances);
    const settled = new Map(balances.map((balance) => [balance.userId, balance.net]));
    for (const transfer of transfers) {
      settled.set(transfer.fromUserId, (settled.get(transfer.fromUserId) ?? 0) + transfer.amount);
      settled.set(transfer.toUserId, (settled.get(transfer.toUserId) ?? 0) - transfer.amount);
    }
    expect([...settled.values()].every((value) => value === 0)).toBe(true);
    expect(transfers.every((transfer) => transfer.amount > 0)).toBe(true);
    expect(transfers.length).toBeLessThanOrEqual(balances.length - 1);
  });

  it("не пропонує переказів, коли всі баланси нульові", () => {
    expect(suggestTransfers([{ userId: "anna", paid: 100, owed: 100, net: 0 }])).toEqual([]);
  });
});
