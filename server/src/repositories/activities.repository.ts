import { prisma } from "../db/prisma.js";

import { fromDbDate, toDbDate } from "./date.mapper.js";

import type { Activity, ActivityCategory, ActivityInput } from "@tripmates/shared";

interface ActivityRow {
  id: string;
  tripId: string;
  title: string;
  date: Date;
  time: string | null;
  location: string | null;
  notes: string | null;
  category: ActivityCategory;
  createdById: string;
  createdAt: Date;
}

function toActivity(row: ActivityRow): Activity {
  return { ...row, date: fromDbDate(row.date), createdAt: row.createdAt.toISOString() };
}

function toActivityData(input: ActivityInput) {
  return { ...input, date: toDbDate(input.date) };
}

export const activitiesRepository = {
  list: async (tripId: string): Promise<Activity[]> => {
    const rows = await prisma.activity.findMany({
      where: { tripId },
      orderBy: [{ date: "asc" }, { time: { sort: "asc", nulls: "first" } }, { createdAt: "asc" }],
    });
    return rows.map(toActivity);
  },

  find: async (tripId: string, activityId: string): Promise<Activity | null> => {
    const row = await prisma.activity.findFirst({ where: { id: activityId, tripId } });
    return row ? toActivity(row) : null;
  },

  create: async (tripId: string, createdById: string, input: ActivityInput): Promise<Activity> =>
    toActivity(await prisma.activity.create({ data: { ...toActivityData(input), tripId, createdById } })),

  update: async (activityId: string, input: ActivityInput): Promise<Activity> =>
    toActivity(await prisma.activity.update({ where: { id: activityId }, data: toActivityData(input) })),

  remove: async (activityId: string): Promise<void> => {
    await prisma.activity.delete({ where: { id: activityId } });
  },
};
