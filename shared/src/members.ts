import { z } from "zod";

import { emailSchema } from "./auth.js";

export const MEMBER_ROLES = ["owner", "member"] as const;

export const memberInviteSchema = z.object({
  email: emailSchema,
});

export type MemberRole = (typeof MEMBER_ROLES)[number];
export type MemberInviteInput = z.infer<typeof memberInviteSchema>;

export interface Member {
  userId: string;
  name: string;
  email: string;
  role: MemberRole;
  joinedAt: string;
}
