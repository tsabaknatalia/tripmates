import { Router } from "express";

import { tripsController } from "../controllers/trips.controller.js";
import { authenticate } from "../middleware/authenticate.js";

export const tripsRouter = Router();

tripsRouter.use(authenticate);
tripsRouter.get("/", tripsController.list);
tripsRouter.post("/", tripsController.create);
tripsRouter.get("/:tripId", tripsController.get);
tripsRouter.put("/:tripId", tripsController.update);
tripsRouter.delete("/:tripId", tripsController.remove);
