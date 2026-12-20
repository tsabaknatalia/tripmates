import { UnauthorizedError } from "../errors/app-error.js";
import { setAuthUserId } from "../http/auth-context.js";
import { readAccessToken } from "../security/token.js";

import type { NextFunction, Request, Response } from "express";

const BEARER_PREFIX = "Bearer ";

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.get("authorization");
  const token = header?.startsWith(BEARER_PREFIX) ? header.slice(BEARER_PREFIX.length) : null;
  const userId = token ? readAccessToken(token) : null;
  if (userId === null) {
    throw new UnauthorizedError("Сесія недійсна або завершилась. Увійдіть знову");
  }
  setAuthUserId(res, userId);
  next();
}
