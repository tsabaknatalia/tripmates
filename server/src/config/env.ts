import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().startsWith("postgres", { error: "DATABASE_URL має бути рядком підключення PostgreSQL" }),
  JWT_SECRET: z.string().min(32, { error: "JWT_SECRET має містити щонайменше 32 символи" }),
  JWT_TTL_SECONDS: z.coerce.number().int().positive().default(604_800),
  CORS_ORIGINS: z
    .string()
    .default("http://localhost:5173")
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim())
        .filter((origin) => origin !== ""),
    ),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Некоректні змінні оточення:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;

export const isProduction = env.NODE_ENV === "production";
