import { ConflictError } from "../errors/app-error.js";
import { idempotencyRepository, type ResourceType } from "../repositories/idempotency.repository.js";

interface IdempotentCreate<T> {
  userId: string;
  key: string | undefined;
  resourceType: ResourceType;
  create: () => Promise<T | null>;
  load: (resourceId: string) => Promise<T>;
}

async function findPrevious(userId: string, key: string | undefined, resourceType: ResourceType): Promise<string | null> {
  return key === undefined ? null : idempotencyRepository.findResourceId(userId, key, resourceType);
}

export const idempotencyService = {
  createOnce: async <T>({ userId, key, resourceType, create, load }: IdempotentCreate<T>): Promise<T> => {
    const previousId = await findPrevious(userId, key, resourceType);
    if (previousId !== null) {
      return load(previousId);
    }
    const created = await create();
    if (created !== null) {
      return created;
    }
    const winnerId = await findPrevious(userId, key, resourceType);
    if (winnerId === null) {
      throw new ConflictError("Ключ ідемпотентності вже використано для іншого запиту");
    }
    return load(winnerId);
  },
};
