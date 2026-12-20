import { IDEMPOTENCY_HEADER } from "@tripmates/shared";
import axios from "axios";


import { API_URL } from "@/shared/config";

import { toApiError } from "./apiError";

interface AuthBridge {
  getToken: () => string | null;
  onUnauthorized: () => void;
}

const REQUEST_TIMEOUT_MS = 15_000;
const UNAUTHORIZED = 401;

let authBridge: AuthBridge = { getToken: () => null, onUnauthorized: () => undefined };

export function connectAuth(bridge: AuthBridge) {
  authBridge = bridge;
}

export function idempotencyHeaders(key: string) {
  return { headers: { [IDEMPOTENCY_HEADER]: key } };
}

export const httpClient = axios.create({ baseURL: API_URL, timeout: REQUEST_TIMEOUT_MS });

httpClient.interceptors.request.use((config) => {
  const token = authBridge.getToken();
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

httpClient.interceptors.response.use(undefined, (error: unknown) => {
  const apiError = toApiError(error);
  if (apiError.status === UNAUTHORIZED) {
    authBridge.onUnauthorized();
  }
  return Promise.reject(apiError);
});
