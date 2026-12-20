import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

import { PrismaClient } from "../src/generated/prisma/client.js";

const DEMO_PASSWORD = "Demo12345";
const DEMO_USERS = [
  { email: "anna@tripmates.test", name: "Анна Коваль" },
  { email: "bohdan@tripmates.test", name: "Богдан Мельник" },
  { email: "olena@tripmates.test", name: "Олена Шевчук" },
] as const;

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? "" }) });

const day = (isoDate: string) => new Date(`${isoDate}T00:00:00.000Z`);

async function upsertUsers(passwordHash: string) {
  return Promise.all(
    DEMO_USERS.map((user) =>
      prisma.user.upsert({ where: { email: user.email }, update: {}, create: { ...user, passwordHash } }),
    ),
  );
}

async function createDemoTrip(userIds: [string, string, string]) {
  const [anna, bohdan, olena] = userIds;
  const trip = await prisma.trip.create({
    data: {
      title: "Карпати влітку",
      destination: "Ворохта, Україна",
      startDate: day("2027-07-10"),
      endDate: day("2027-07-14"),
      budget: 1_500_000,
      description: "Похід на Говерлу та відпочинок у горах.",
      members: { create: [{ userId: anna, role: "owner" }, { userId: bohdan }, { userId: olena }] },
      activities: {
        create: [
          { title: "Сходження на Говерлу", date: day("2027-07-11"), time: "07:00", category: "sightseeing", createdById: anna },
          { title: "Вечеря з бануші", date: day("2027-07-11"), time: "19:30", category: "food", createdById: bohdan },
        ],
      },
    },
  });
  await prisma.$transaction(async (tx) => {
    const expense = await tx.expense.create({
      data: { tripId: trip.id, title: "Оренда будиночка", amount: 900_000, category: "lodging", spentOn: day("2027-07-10"), paidById: anna, splitMode: "equal", createdById: anna },
    });
    await tx.expenseShare.createMany({
      data: [anna, bohdan, olena].map((userId) => ({ expenseId: expense.id, tripId: trip.id, userId, amount: 300_000 })),
    });
  });
}

async function main() {
  const existing = await prisma.user.count({ where: { email: { in: DEMO_USERS.map((user) => user.email) } } });
  const users = await upsertUsers(await bcrypt.hash(DEMO_PASSWORD, 12));
  const [anna, bohdan, olena] = users;
  if (existing === 0 && anna && bohdan && olena) {
    await createDemoTrip([anna.id, bohdan.id, olena.id]);
  }
  console.log(`Демо-користувачі готові. Пароль: ${DEMO_PASSWORD}`);
}

await main().finally(() => prisma.$disconnect());
