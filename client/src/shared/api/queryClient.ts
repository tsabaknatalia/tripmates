import { QueryClient } from "@tanstack/react-query";

import { ApiError } from "./apiError";

const STALE_TIME_MS = 30_000;
const MAX_RETRIES = 2;
const CLIENT_ERROR_MIN = 400;
const SERVER_ERROR_MIN = 500;

function shouldRetry(failureCount: number, error: unknown): boolean {
  const isClientError = error instanceof ApiError && error.status >= CLIENT_ERROR_MIN && error.status < SERVER_ERROR_MIN;
  return !isClientError && failureCount < MAX_RETRIES;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: STALE_TIME_MS, retry: shouldRetry, refetchOnWindowFocus: false },
    mutations: { retry: false },
  },
});
