import { settlementInputSchema } from "@tripmates/shared";

import { getAuthUserId } from "../http/auth-context.js";
import { readIdempotencyKey } from "../http/idempotency.js";
import { settlementParamsSchema, tripParamsSchema } from "../http/params.js";
import { parseWith } from "../http/parse.js";
import { balancesService } from "../services/balances.service.js";
import { settlementsService } from "../services/settlements.service.js";

import type { Request, Response } from "express";

export const settlementsController = {
  list: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    res.json(await settlementsService.list(tripId, getAuthUserId(res)));
  },

  create: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    const input = parseWith(settlementInputSchema, req.body);
    const created = await settlementsService.create({ tripId, createdById: getAuthUserId(res), input, key: readIdempotencyKey(req) });
    res.status(201).json(created);
  },

  remove: async (req: Request, res: Response) => {
    const ref = parseWith(settlementParamsSchema, req.params);
    await settlementsService.remove(ref, getAuthUserId(res));
    res.status(204).end();
  },

  balances: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    res.json(await balancesService.get(tripId, getAuthUserId(res)));
  },
};
