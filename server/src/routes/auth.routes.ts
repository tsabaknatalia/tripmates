import { Router } from "express";

import { authController } from "../controllers/auth.controller.js";
import { authRateLimit } from "../middleware/rate-limit.js";

export const authRouter = Router();

authRouter.post("/register", authRateLimit, authController.register);
authRouter.post("/login", authRateLimit, authController.login);
