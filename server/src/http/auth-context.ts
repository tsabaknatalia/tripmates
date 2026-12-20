import { UnauthorizedError } from "../errors/app-error.js";

import type { Response } from "express";


declare module "express-serve-static-core" {
  interface Locals {
    userId?: string;
  }
}

export function setAuthUserId(res: Response, userId: string) {
  res.locals.userId = userId;
}

export function getAuthUserId(res: Response): string {
  const { userId } = res.locals;
  if (userId === undefined) {
    throw new UnauthorizedError();
  }
  return userId;
}
