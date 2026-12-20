import { Router } from "express";

import { tripsController } from "../controllers/trips.controller.js";
import { authenticate } from "../middleware/authenticate.js";

import { activitiesRouter } from "./activities.routes.js";
import { expensesRouter } from "./expenses.routes.js";
import { membersRouter } from "./members.routes.js";

export const tripsRouter = Router();

tripsRouter.use(authenticate);
tripsRouter.get("/", tripsController.list);
tripsRouter.post("/", tripsController.create);
tripsRouter.get("/:tripId", tripsController.get);
tripsRouter.put("/:tripId", tripsController.update);
tripsRouter.delete("/:tripId", tripsController.remove);
tripsRouter.use("/:tripId/members", membersRouter);
tripsRouter.use("/:tripId/activities", activitiesRouter);
tripsRouter.use("/:tripId/expenses", expensesRouter);
