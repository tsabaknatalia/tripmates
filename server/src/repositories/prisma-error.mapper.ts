import { ConflictError } from "../errors/app-error.js";
import { Prisma } from "../generated/prisma/client.js";

const UNIQUE_VIOLATION = "P2002";
const FOREIGN_KEY_VIOLATION = "P2003";

function hasCode(error: unknown, code: string): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;
}

export function isUniqueViolation(error: unknown): boolean {
  return hasCode(error, UNIQUE_VIOLATION);
}

export function rethrowAsConflict(error: unknown, messages: { unique?: string; reference?: string }): never {
  if (messages.unique !== undefined && hasCode(error, UNIQUE_VIOLATION)) {
    throw new ConflictError(messages.unique);
  }
  if (messages.reference !== undefined && hasCode(error, FOREIGN_KEY_VIOLATION)) {
    throw new ConflictError(messages.reference);
  }
  throw error;
}
