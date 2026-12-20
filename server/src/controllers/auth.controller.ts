import { loginSchema, registerSchema } from "@tripmates/shared";

import { getAuthUserId } from "../http/auth-context.js";
import { parseWith } from "../http/parse.js";
import { authService } from "../services/auth.service.js";

import type { Request, Response } from "express";

export const authController = {
  register: async (req: Request, res: Response) => {
    const input = parseWith(registerSchema, req.body);
    res.status(201).json(await authService.register(input));
  },

  login: async (req: Request, res: Response) => {
    const input = parseWith(loginSchema, req.body);
    res.json(await authService.login(input));
  },

  me: async (_req: Request, res: Response) => {
    res.json(await authService.getProfile(getAuthUserId(res)));
  },
};
