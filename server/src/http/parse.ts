import { ValidationError } from "../errors/app-error.js";

import type { FieldErrors } from "@tripmates/shared";
import type { z } from "zod";


const ROOT_FIELD = "form";

function toFieldErrors(error: z.ZodError): FieldErrors {
  const fields: FieldErrors = {};
  for (const issue of error.issues) {
    const path = issue.path.length > 0 ? issue.path.join(".") : ROOT_FIELD;
    fields[path] ??= issue.message;
  }
  return fields;
}

export function parseWith<TSchema extends z.ZodType>(schema: TSchema, input: unknown): z.output<TSchema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ValidationError(toFieldErrors(result.error));
  }
  return result.data;
}
