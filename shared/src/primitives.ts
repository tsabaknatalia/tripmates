import { z } from "zod";

export const MAX_AMOUNT = 100_000_000;
export const CURRENCIES = ["UAH", "EUR", "USD", "PLN"] as const;

export const idSchema = z.uuid({ error: "Некоректний ідентифікатор" });

export const isoDateSchema = z.iso.date({ error: "Вкажіть дату у форматі РРРР-ММ-ДД" });

export const amountSchema = z
  .int({ error: "Вкажіть коректну суму, наприклад 250 або 99.50" })
  .positive({ error: "Сума має бути більшою за нуль" })
  .max(MAX_AMOUNT, { error: "Сума завелика" });

export const currencySchema = z.enum(CURRENCIES, { error: "Оберіть валюту зі списку" });

export const optionalTextSchema = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: `Не більше ${String(max)} символів` })
    .transform((value) => (value === "" ? null : value))
    .nullable();

export const requiredTextSchema = (min: number, max: number) =>
  z
    .string({ error: "Поле обовʼязкове" })
    .trim()
    .min(min, { error: `Щонайменше ${String(min)} символи` })
    .max(max, { error: `Не більше ${String(max)} символів` });

export const pageSchema = z.coerce.number().int().min(1).default(1);

export const pageSizeSchema = (fallback: number) => z.coerce.number().int().min(1).max(50).default(fallback);

export type Currency = z.infer<typeof currencySchema>;
