import { Router } from "express";

import { settlementsController } from "../controllers/settlements.controller.js";

export const settlementsRouter = Router({ mergeParams: true });

settlementsRouter.get("/", settlementsController.list);
settlementsRouter.post("/", settlementsController.create);
settlementsRouter.delete("/:settlementId", settlementsController.remove);
