import { registerSchema } from "@tripmates/shared";
import { z } from "zod";

export const registerFormSchema = registerSchema
  .extend({
    confirmPassword: z.string().min(1, { error: "Повторіть пароль" }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    error: "Паролі не збігаються",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.input<typeof registerFormSchema>;
export type RegisterFormOutput = z.output<typeof registerFormSchema>;

export const REGISTER_FIELDS = ["name", "email", "password", "confirmPassword"] as const;
