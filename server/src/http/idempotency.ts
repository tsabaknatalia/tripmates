import { IDEMPOTENCY_HEADER, idSchema } from "@tripmates/shared";

import { parseWith } from "./parse.js";

import type { Request } from "express";

const headerSchema = idSchema.optional();

export function readIdempotencyKey(req: Request): string | undefined {
  return parseWith(headerSchema, req.get(IDEMPOTENCY_HEADER));
}
