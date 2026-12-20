import { tripInputSchema, tripListQuerySchema } from "@tripmates/shared";

import { getAuthUserId } from "../http/auth-context.js";
import { readIdempotencyKey } from "../http/idempotency.js";
import { tripParamsSchema } from "../http/params.js";
import { parseWith } from "../http/parse.js";
import { tripsService } from "../services/trips.service.js";

import type { Request, Response } from "express";

export const tripsController = {
  list: async (req: Request, res: Response) => {
    const query = parseWith(tripListQuerySchema, req.query);
    res.json(await tripsService.list(getAuthUserId(res), query));
  },

  get: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    res.json(await tripsService.get(tripId, getAuthUserId(res)));
  },

  create: async (req: Request, res: Response) => {
    const input = parseWith(tripInputSchema, req.body);
    res.status(201).json(await tripsService.create(getAuthUserId(res), input, readIdempotencyKey(req)));
  },

  update: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    const input = parseWith(tripInputSchema, req.body);
    res.json(await tripsService.update(tripId, getAuthUserId(res), input));
  },

  remove: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    await tripsService.remove(tripId, getAuthUserId(res));
    res.status(204).end();
  },
};
