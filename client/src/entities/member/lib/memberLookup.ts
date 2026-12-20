import type { SelectOption } from "@/shared/ui";
import type { Member } from "@tripmates/shared";

const UNKNOWN_MEMBER = "Колишній учасник";

export function createMemberLookup(members: readonly Member[]): (userId: string) => string {
  const names = new Map(members.map((member) => [member.userId, member.name]));
  return (userId) => names.get(userId) ?? UNKNOWN_MEMBER;
}

export function toMemberOptions(members: readonly Member[]): SelectOption[] {
  return members.map((member) => ({ value: member.userId, label: member.name }));
}
