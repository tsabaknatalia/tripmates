import { prisma } from "../db/prisma.js";

import { isUniqueViolation } from "./prisma-error.mapper.js";

import type { IdempotentResource, Prisma } from "../generated/prisma/client.js";

export type ResourceType = IdempotentResource;

export interface IdempotencyScope {
  userId: string;
  key: string | undefined;
  resourceType: ResourceType;
}

type CreateInTransaction<T> = (tx: Prisma.TransactionClient) => Promise<{ id: string; result: T }>;

export const idempotencyRepository = {
  findResourceId: async (userId: string, key: string, resourceType: ResourceType): Promise<string | null> => {
    const record = await prisma.idempotencyKey.findUnique({ where: { userId_key: { userId, key } } });
    return record?.resourceType === resourceType ? record.resourceId : null;
  },

  createWithKey: async <T>({ userId, key, resourceType }: IdempotencyScope, create: CreateInTransaction<T>): Promise<T | null> => {
    try {
      return await prisma.$transaction(async (tx) => {
        const { id, result } = await create(tx);
        if (key !== undefined) {
          await tx.idempotencyKey.create({ data: { userId, key, resourceType, resourceId: id } });
        }
        return result;
      });
    } catch (error) {
      if (key !== undefined && isUniqueViolation(error)) {
        return null;
      }
      throw error;
    }
  },
};
