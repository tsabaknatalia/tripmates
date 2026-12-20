import { httpClient } from "@/shared/api";

import type { AuthResponse, LoginInput, RegisterInput } from "@tripmates/shared";

export const sessionApi = {
  login: async (input: LoginInput): Promise<AuthResponse> => (await httpClient.post<AuthResponse>("/auth/login", input)).data,
  register: async (input: RegisterInput): Promise<AuthResponse> =>
    (await httpClient.post<AuthResponse>("/auth/register", input)).data,
};
