import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { prisma } from "./db/prisma.js";

const server = createApp().listen(env.PORT, () => {
  logger.info(`API запущено на порту ${String(env.PORT)}`);
});

function shutdown(signal: string) {
  logger.info(`Отримано ${signal}, зупиняю сервер`);
  server.close(() => {
    void prisma.$disconnect().finally(() => process.exit(0));
  });
}

process.on("SIGTERM", () => {
  shutdown("SIGTERM");
});
process.on("SIGINT", () => {
  shutdown("SIGINT");
});
