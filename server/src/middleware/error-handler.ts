import { logger } from "../config/logger.js";
import { AppError } from "../errors/app-error.js";

import type { ApiErrorBody } from "@tripmates/shared";
import type { NextFunction, Request, Response } from "express";


function isBodyParserError(error: unknown): boolean {
  return error instanceof Error && "type" in error && error.type === "entity.parse.failed";
}

function toAppError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  if (isBodyParserError(error)) {
    return new AppError({ status: 400, code: "VALIDATION_ERROR", message: "Тіло запиту містить некоректний JSON" });
  }
  logger.error("Необроблена помилка", error instanceof Error ? { name: error.name, message: error.message, stack: error.stack } : error);
  return new AppError({ status: 500, code: "INTERNAL_ERROR", message: "Внутрішня помилка сервера. Спробуйте пізніше" });
}

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  const appError = toAppError(error);
  const body: ApiErrorBody = {
    error: {
      code: appError.code,
      message: appError.message,
      ...(appError.fields ? { fields: appError.fields } : {}),
    },
  };
  res.status(appError.status).json(body);
}
