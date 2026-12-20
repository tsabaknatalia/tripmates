import { activityInputSchema } from "@tripmates/shared";

import { getAuthUserId } from "../http/auth-context.js";
import { activityParamsSchema, tripParamsSchema } from "../http/params.js";
import { parseWith } from "../http/parse.js";
import { activitiesService } from "../services/activities.service.js";

import type { Request, Response } from "express";

export const activitiesController = {
  list: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    res.json(await activitiesService.list(tripId, getAuthUserId(res)));
  },

  get: async (req: Request, res: Response) => {
    const ref = parseWith(activityParamsSchema, req.params);
    res.json(await activitiesService.get(ref, getAuthUserId(res)));
  },

  create: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    const input = parseWith(activityInputSchema, req.body);
    res.status(201).json(await activitiesService.create(tripId, getAuthUserId(res), input));
  },

  update: async (req: Request, res: Response) => {
    const ref = parseWith(activityParamsSchema, req.params);
    const input = parseWith(activityInputSchema, req.body);
    res.json(await activitiesService.update(ref, getAuthUserId(res), input));
  },

  remove: async (req: Request, res: Response) => {
    const ref = parseWith(activityParamsSchema, req.params);
    await activitiesService.remove(ref, getAuthUserId(res));
    res.status(204).end();
  },
};
