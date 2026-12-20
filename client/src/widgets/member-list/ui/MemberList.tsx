import { MemberRoleBadge } from "@/entities/member";
import { selectSessionUser, useSessionStore } from "@/entities/session";
import { InviteMemberForm } from "@/features/member-invite";
import { RemoveMemberButton } from "@/features/member-remove";
import { Card } from "@/shared/ui";

import styles from "./MemberList.module.css";

import type { Member, TripDetails } from "@tripmates/shared";

function canRemove(member: Member, viewerId: string | undefined, isOwner: boolean): boolean {
  if (member.role === "owner") {
    return false;
  }
  return isOwner || member.userId === viewerId;
}

export function MemberList({ trip }: { trip: TripDetails }) {
  const viewer = useSessionStore(selectSessionUser);
  const isOwner = trip.myRole === "owner";
  return (
    <div className={styles.layout}>
      <Card as="section" aria-labelledby="members-heading">
        <h2 id="members-heading" className={styles.heading}>
          Учасники ({trip.members.length})
        </h2>
        <ul className={styles.list}>
          {trip.members.map((member) => (
            <li key={member.userId} className={styles.item}>
              <span className={styles.person}>
                <strong>{member.name}</strong>
                <span className={styles.email}>{member.email}</span>
              </span>
              <span className={styles.badge}>
                <MemberRoleBadge role={member.role} />
              </span>
              {canRemove(member, viewer?.id, isOwner) ? (
                <span className={styles.action}>
                  <RemoveMemberButton tripId={trip.id} member={member} isSelf={member.userId === viewer?.id} />
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </Card>
      {isOwner ? (
        <Card as="section" aria-labelledby="invite-heading">
          <h2 id="invite-heading" className={styles.heading}>
            Запросити учасника
          </h2>
          <InviteMemberForm tripId={trip.id} />
        </Card>
      ) : null}
    </div>
  );
}
