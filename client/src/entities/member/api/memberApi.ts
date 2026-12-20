import { httpClient } from "@/shared/api";

import type { Member, MemberInviteInput } from "@tripmates/shared";

export const memberApi = {
  invite: async (tripId: string, input: MemberInviteInput): Promise<Member> =>
    (await httpClient.post<Member>(`/trips/${tripId}/members`, input)).data,
  remove: async (tripId: string, userId: string): Promise<void> => {
    await httpClient.delete(`/trips/${tripId}/members/${userId}`);
  },
};
