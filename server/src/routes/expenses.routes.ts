import { Router } from "express";

import { expensesController } from "../controllers/expenses.controller.js";

export const expensesRouter = Router({ mergeParams: true });

expensesRouter.get("/", expensesController.list);
expensesRouter.post("/", expensesController.create);
expensesRouter.get("/:expenseId", expensesController.get);
expensesRouter.put("/:expenseId", expensesController.update);
expensesRouter.delete("/:expenseId", expensesController.remove);
