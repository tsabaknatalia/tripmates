import { prisma } from "../db/prisma.js";

import { fromDbDate, toDbDate } from "./date.mapper.js";
import { idempotencyRepository } from "./idempotency.repository.js";
import { toTripDetails, toTripSummary } from "./trips.mapper.js";

import type { Prisma } from "../generated/prisma/client.js";
import type { SortOrder, TripDetails, TripInput, TripListQuery, TripSortField, TripSummary } from "@tripmates/shared";

const detailsInclude = {
  members: { include: { user: { select: { name: true, email: true } } }, orderBy: { joinedAt: "asc" } },
} as const;

function toTripData(input: TripInput) {
  return { ...input, startDate: toDbDate(input.startDate), endDate: toDbDate(input.endDate) };
}

function buildOrderBy(sortBy: TripSortField, order: SortOrder): Prisma.TripOrderByWithRelationInput {
  switch (sortBy) {
    case "title":
      return { title: order };
    case "createdAt":
      return { createdAt: order };
    case "startDate":
      return { startDate: order };
  }
}

function buildWhere(userId: string, query: TripListQuery): Prisma.TripWhereInput {
  const search = query.search ? { contains: query.search, mode: "insensitive" as const } : undefined;
  return {
    members: { some: { userId } },
    ...(query.status ? { status: query.status } : {}),
    ...(search ? { OR: [{ title: search }, { destination: search }] } : {}),
  };
}

async function sumExpensesByTrip(tripIds: string[]): Promise<Map<string, number>> {
  const groups = await prisma.expense.groupBy({ by: ["tripId"], where: { tripId: { in: tripIds } }, _sum: { amount: true } });
  return new Map(groups.map((group) => [group.tripId, group._sum.amount ?? 0]));
}

export const tripsRepository = {
  list: async (userId: string, query: TripListQuery): Promise<{ items: TripSummary[]; total: number }> => {
    const where = buildWhere(userId, query);
    const [total, rows] = await prisma.$transaction([
      prisma.trip.count({ where }),
      prisma.trip.findMany({
        where,
        orderBy: [buildOrderBy(query.sortBy, query.order), { id: "asc" }],
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
        include: { _count: { select: { members: true } }, members: { where: { userId }, select: { role: true } } },
      }),
    ]);
    const totals = await sumExpensesByTrip(rows.map((row) => row.id));
    const items = rows.map((row) =>
      toTripSummary(row, {
        memberCount: row._count.members,
        totalSpent: totals.get(row.id) ?? 0,
        myRole: row.members[0]?.role ?? "member",
      }),
    );
    return { items, total };
  },

  findDetails: async (tripId: string, viewerId: string): Promise<TripDetails | null> => {
    const row = await prisma.trip.findUnique({ where: { id: tripId }, include: detailsInclude });
    if (!row) {
      return null;
    }
    const totals = await sumExpensesByTrip([tripId]);
    return toTripDetails(row, viewerId, totals.get(tripId) ?? 0);
  },

  findDateRange: async (tripId: string): Promise<{ startDate: string; endDate: string } | null> => {
    const row = await prisma.trip.findUnique({ where: { id: tripId }, select: { startDate: true, endDate: true } });
    return row ? { startDate: fromDbDate(row.startDate), endDate: fromDbDate(row.endDate) } : null;
  },

  create: (ownerId: string, input: TripInput, key: string | undefined): Promise<string | null> =>
    idempotencyRepository.createWithKey({ userId: ownerId, key, resourceType: "trip" }, async (tx) => {
      const trip = await tx.trip.create({
        data: { ...toTripData(input), members: { create: { userId: ownerId, role: "owner" } } },
        select: { id: true },
      });
      return { id: trip.id, result: trip.id };
    }),

  update: async (tripId: string, input: TripInput): Promise<void> => {
    await prisma.trip.update({ where: { id: tripId }, data: toTripData(input) });
  },

  remove: async (tripId: string): Promise<void> => {
    await prisma.trip.delete({ where: { id: tripId } });
  },
};
