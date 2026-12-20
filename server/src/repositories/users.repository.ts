import { prisma } from "../db/prisma.js";

import { rethrowAsConflict } from "./prisma-error.mapper.js";

import type { AuthUser } from "@tripmates/shared";

export interface UserCredentials extends AuthUser {
  passwordHash: string;
}

const publicUserSelect = { id: true, name: true, email: true } as const;

export const usersRepository = {
  findCredentialsByEmail: (email: string): Promise<UserCredentials | null> =>
    prisma.user.findUnique({ where: { email }, select: { ...publicUserSelect, passwordHash: true } }),

  findById: (id: string): Promise<AuthUser | null> => prisma.user.findUnique({ where: { id }, select: publicUserSelect }),

  findByEmail: (email: string): Promise<AuthUser | null> =>
    prisma.user.findUnique({ where: { email }, select: publicUserSelect }),

  create: async (data: { name: string; email: string; passwordHash: string }): Promise<AuthUser> => {
    try {
      return await prisma.user.create({ data, select: publicUserSelect });
    } catch (error) {
      return rethrowAsConflict(error, { unique: "Користувач з такою поштою вже зареєстрований" });
    }
  },
};
