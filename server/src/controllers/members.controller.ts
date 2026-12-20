import { memberInviteSchema } from "@tripmates/shared";

import { getAuthUserId } from "../http/auth-context.js";
import { memberParamsSchema, tripParamsSchema } from "../http/params.js";
import { parseWith } from "../http/parse.js";
import { membersService } from "../services/members.service.js";

import type { Request, Response } from "express";

export const membersController = {
  list: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    res.json(await membersService.list(tripId, getAuthUserId(res)));
  },

  invite: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    const { email } = parseWith(memberInviteSchema, req.body);
    res.status(201).json(await membersService.invite(tripId, getAuthUserId(res), email));
  },

  remove: async (req: Request, res: Response) => {
    const { tripId, userId } = parseWith(memberParamsSchema, req.params);
    await membersService.remove({ tripId, actorId: getAuthUserId(res), targetId: userId });
    res.status(204).end();
  },
};
