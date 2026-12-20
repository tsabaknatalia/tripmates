import { NotFoundError, UnauthorizedError } from "../errors/app-error.js";
import { usersRepository } from "../repositories/users.repository.js";
import { hashPassword, verifyPassword } from "../security/password.js";
import { signAccessToken } from "../security/token.js";

import type { AuthResponse, AuthUser, LoginInput, RegisterInput } from "@tripmates/shared";

function issueSession(user: AuthUser): AuthResponse {
  return { user, token: signAccessToken(user.id) };
}

export const authService = {
  register: async (input: RegisterInput): Promise<AuthResponse> => {
    const passwordHash = await hashPassword(input.password);
    const user = await usersRepository.create({ name: input.name, email: input.email, passwordHash });
    return issueSession(user);
  },

  login: async (input: LoginInput): Promise<AuthResponse> => {
    const credentials = await usersRepository.findCredentialsByEmail(input.email);
    const isValid = await verifyPassword(input.password, credentials?.passwordHash ?? null);
    if (!credentials || !isValid) {
      throw new UnauthorizedError("Невірна пошта або пароль");
    }
    return issueSession({ id: credentials.id, name: credentials.name, email: credentials.email });
  },

  getProfile: async (userId: string): Promise<AuthUser> => {
    const user = await usersRepository.findById(userId);
    if (!user) {
      throw new NotFoundError("Користувача не знайдено");
    }
    return user;
  },
};
