import { Router } from "express";

import { activitiesController } from "../controllers/activities.controller.js";

export const activitiesRouter = Router({ mergeParams: true });

activitiesRouter.get("/", activitiesController.list);
activitiesRouter.post("/", activitiesController.create);
activitiesRouter.get("/:activityId", activitiesController.get);
activitiesRouter.put("/:activityId", activitiesController.update);
activitiesRouter.delete("/:activityId", activitiesController.remove);
