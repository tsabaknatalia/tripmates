import { z } from "zod";

import { requiredTextSchema } from "./primitives.js";

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;

export const emailSchema = z
  .string({ error: "Вкажіть електронну пошту" })
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: "Некоректна електронна пошта" }).max(254, { error: "Занадто довга адреса" }));

export const passwordSchema = z
  .string({ error: "Вкажіть пароль" })
  .min(PASSWORD_MIN_LENGTH, { error: `Пароль має містити щонайменше ${String(PASSWORD_MIN_LENGTH)} символів` })
  .max(PASSWORD_MAX_LENGTH, { error: `Пароль має містити не більше ${String(PASSWORD_MAX_LENGTH)} символів` })
  .regex(/\p{L}/u, { error: "Пароль має містити хоча б одну літеру" })
  .regex(/\d/, { error: "Пароль має містити хоча б одну цифру" });

export const registerSchema = z.object({
  name: requiredTextSchema(2, 60),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string({ error: "Вкажіть пароль" }).min(1, { error: "Вкажіть пароль" }),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}
