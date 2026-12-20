import { rateLimit } from "express-rate-limit";

import { AppError } from "../errors/app-error.js";

const AUTH_WINDOW_MS = 15 * 60_000;
const AUTH_ATTEMPTS_PER_WINDOW = 10;

export const authRateLimit = rateLimit({
  windowMs: AUTH_WINDOW_MS,
  limit: AUTH_ATTEMPTS_PER_WINDOW,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(new AppError({ status: 429, code: "RATE_LIMITED", message: "Забагато спроб. Спробуйте знову за 15 хвилин" }));
  },
});
