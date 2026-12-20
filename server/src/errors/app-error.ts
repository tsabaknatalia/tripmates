import type { ErrorCode, FieldErrors } from "@tripmates/shared";

interface AppErrorOptions {
  status: number;
  code: ErrorCode;
  message: string;
  fields?: FieldErrors;
}

export class AppError extends Error {
  readonly status: number;
  readonly code: ErrorCode;
  readonly fields: FieldErrors | undefined;

  constructor({ status, code, message, fields }: AppErrorOptions) {
    super(message);
    this.name = new.target.name;
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export class ValidationError extends AppError {
  constructor(fields: FieldErrors, message = "Перевірте правильність заповнення полів") {
    super({ status: 400, code: "VALIDATION_ERROR", message, fields });
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Потрібно увійти в систему") {
    super({ status: 401, code: "UNAUTHORIZED", message });
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Недостатньо прав для цієї дії") {
    super({ status: 403, code: "FORBIDDEN", message });
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Ресурс не знайдено") {
    super({ status: 404, code: "NOT_FOUND", message });
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super({ status: 409, code: "CONFLICT", message });
  }
}
