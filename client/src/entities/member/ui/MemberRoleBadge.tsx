import { Badge } from "@/shared/ui";

import type { MemberRole } from "@tripmates/shared";

const ROLE_LABELS: Record<MemberRole, string> = { owner: "Організатор", member: "Учасник" };

export function MemberRoleBadge({ role }: { role: MemberRole }) {
  return <Badge tone={role === "owner" ? "warning" : "neutral"}>{ROLE_LABELS[role]}</Badge>;
}
