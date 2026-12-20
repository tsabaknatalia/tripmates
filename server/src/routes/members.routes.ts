import { Router } from "express";

import { membersController } from "../controllers/members.controller.js";

export const membersRouter = Router({ mergeParams: true });

membersRouter.get("/", membersController.list);
membersRouter.post("/", membersController.invite);
membersRouter.delete("/:userId", membersController.remove);
