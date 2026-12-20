import { beforeEach, describe, expect, it, vi } from "vitest";

import { ConflictError } from "../src/errors/app-error.js";
import { idempotencyRepository } from "../src/repositories/idempotency.repository.js";
import { idempotencyService } from "../src/services/idempotency.service.js";

vi.mock("../src/repositories/idempotency.repository.js", () => ({
  idempotencyRepository: { findResourceId: vi.fn(), createWithKey: vi.fn() },
}));

const findResourceId = vi.mocked(idempotencyRepository.findResourceId);

const request = (create: () => Promise<string | null>) => ({
  userId: "anna",
  key: "key-1",
  resourceType: "expense" as const,
  create,
  load: (resourceId: string) => Promise.resolve(`loaded:${resourceId}`),
});

describe("idempotencyService.createOnce", () => {
  beforeEach(() => {
    findResourceId.mockReset();
  });

  it("повтор з тим самим ключем повертає раніше створений запис і не створює новий", async () => {
    findResourceId.mockResolvedValueOnce("expense-1");
    const create = vi.fn(() => Promise.resolve("new"));
    await expect(idempotencyService.createOnce(request(create))).resolves.toBe("loaded:expense-1");
    expect(create).not.toHaveBeenCalled();
  });

  it("у гонці двох запитів той, що програв, отримує запис переможця", async () => {
    findResourceId.mockResolvedValueOnce(null).mockResolvedValueOnce("expense-winner");
    await expect(idempotencyService.createOnce(request(() => Promise.resolve(null)))).resolves.toBe("loaded:expense-winner");
  });

  it("ключ, уже використаний для іншого типу запису, дає конфлікт", async () => {
    findResourceId.mockResolvedValue(null);
    await expect(idempotencyService.createOnce(request(() => Promise.resolve(null)))).rejects.toBeInstanceOf(ConflictError);
  });
});
