import { expenseInputSchema, expenseListQuerySchema } from "@tripmates/shared";

import { getAuthUserId } from "../http/auth-context.js";
import { expenseParamsSchema, tripParamsSchema } from "../http/params.js";
import { parseWith } from "../http/parse.js";
import { expensesService } from "../services/expenses.service.js";

import type { Request, Response } from "express";

export const expensesController = {
  list: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    const query = parseWith(expenseListQuerySchema, req.query);
    res.json(await expensesService.list(tripId, getAuthUserId(res), query));
  },

  get: async (req: Request, res: Response) => {
    const ref = parseWith(expenseParamsSchema, req.params);
    res.json(await expensesService.get(ref, getAuthUserId(res)));
  },

  create: async (req: Request, res: Response) => {
    const { tripId } = parseWith(tripParamsSchema, req.params);
    const input = parseWith(expenseInputSchema, req.body);
    res.status(201).json(await expensesService.create(tripId, getAuthUserId(res), input));
  },

  update: async (req: Request, res: Response) => {
    const ref = parseWith(expenseParamsSchema, req.params);
    const input = parseWith(expenseInputSchema, req.body);
    res.json(await expensesService.update(ref, getAuthUserId(res), input));
  },

  remove: async (req: Request, res: Response) => {
    const ref = parseWith(expenseParamsSchema, req.params);
    await expensesService.remove(ref, getAuthUserId(res));
    res.status(204).end();
  },
};
