import { prisma } from "../db/prisma.js";

import { rethrowAsConflict } from "./prisma-error.mapper.js";

import type { Member, MemberRole } from "@tripmates/shared";

const memberInclude = { user: { select: { name: true, email: true } } } as const;

interface MemberRow {
  userId: string;
  role: MemberRole;
  joinedAt: Date;
  user: { name: string; email: string };
}

export function toMember(row: MemberRow): Member {
  return {
    userId: row.userId,
    name: row.user.name,
    email: row.user.email,
    role: row.role,
    joinedAt: row.joinedAt.toISOString(),
  };
}

export const membersRepository = {
  findRole: async (tripId: string, userId: string): Promise<MemberRole | null> => {
    const membership = await prisma.tripMember.findUnique({
      where: { tripId_userId: { tripId, userId } },
      select: { role: true },
    });
    return membership?.role ?? null;
  },

  listUserIds: async (tripId: string): Promise<string[]> => {
    const rows = await prisma.tripMember.findMany({ where: { tripId }, select: { userId: true } });
    return rows.map((row) => row.userId);
  },

  list: async (tripId: string): Promise<Member[]> => {
    const rows = await prisma.tripMember.findMany({ where: { tripId }, include: memberInclude, orderBy: { joinedAt: "asc" } });
    return rows.map(toMember);
  },

  add: async (tripId: string, userId: string): Promise<Member> => {
    try {
      return toMember(await prisma.tripMember.create({ data: { tripId, userId, role: "member" }, include: memberInclude }));
    } catch (error) {
      return rethrowAsConflict(error, { unique: "Цей користувач уже є учасником поїздки" });
    }
  },

  hasFinancialRecords: async (tripId: string, userId: string): Promise<boolean> => {
    const [paid, shares, settlements] = await prisma.$transaction([
      prisma.expense.count({ where: { tripId, paidById: userId } }),
      prisma.expenseShare.count({ where: { tripId, userId } }),
      prisma.settlement.count({ where: { tripId, OR: [{ fromUserId: userId }, { toUserId: userId }] } }),
    ]);
    return paid + shares + settlements > 0;
  },

  remove: async (tripId: string, userId: string): Promise<void> => {
    try {
      await prisma.tripMember.delete({ where: { tripId_userId: { tripId, userId } } });
    } catch (error) {
      rethrowAsConflict(error, { reference: "Учасник має повʼязані витрати або розрахунки" });
    }
  },
};
