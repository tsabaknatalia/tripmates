import { isAxiosError } from "axios";

import type { ApiErrorBody, ErrorCode, FieldErrors } from "@tripmates/shared";

const NETWORK_MESSAGE = "Немає звʼязку із сервером. Перевірте інтернет і спробуйте ще раз";
const UNKNOWN_MESSAGE = "Сталася неочікувана помилка. Спробуйте ще раз";

export class ApiError extends Error {
  readonly status: number;
  readonly code: ErrorCode | "NETWORK_ERROR";
  readonly fields: FieldErrors;

  constructor(status: number, body: ApiErrorBody["error"] | { code: "NETWORK_ERROR"; message: string }) {
    super(body.message);
    this.name = "ApiError";
    this.status = status;
    this.code = body.code;
    this.fields = ("fields" in body ? body.fields : undefined) ?? {};
  }
}

function isApiErrorBody(data: unknown): data is ApiErrorBody {
  return typeof data === "object" && data !== null && "error" in data;
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }
  if (isAxiosError(error) && error.response && isApiErrorBody(error.response.data)) {
    return new ApiError(error.response.status, error.response.data.error);
  }
  if (isAxiosError(error) && !error.response) {
    return new ApiError(0, { code: "NETWORK_ERROR", message: NETWORK_MESSAGE });
  }
  return new ApiError(500, { code: "INTERNAL_ERROR", message: UNKNOWN_MESSAGE });
}
