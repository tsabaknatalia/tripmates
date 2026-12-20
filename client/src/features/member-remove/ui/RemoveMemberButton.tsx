import { useQueryClient } from "@tanstack/react-query";

import { memberApi } from "@/entities/member";
import { tripKeys } from "@/entities/trip";
import { ROUTES } from "@/shared/config";
import { useTransitionNavigate } from "@/shared/lib";
import { ConfirmActionButton } from "@/shared/ui";

import type { Member } from "@tripmates/shared";

interface RemoveMemberButtonProps {
  tripId: string;
  member: Member;
  isSelf: boolean;
}

export function RemoveMemberButton({ tripId, member, isSelf }: RemoveMemberButtonProps) {
  const queryClient = useQueryClient();
  const navigate = useTransitionNavigate();

  const removeMember = async () => {
    await memberApi.remove(tripId, member.userId);
    if (isSelf) {
      queryClient.removeQueries({ queryKey: tripKeys.detail(tripId) });
      await queryClient.invalidateQueries({ queryKey: tripKeys.lists() });
      await navigate(ROUTES.trips, { replace: true, direction: "back" });
      return;
    }
    await queryClient.invalidateQueries({ queryKey: tripKeys.detail(tripId) });
  };

  return (
    <ConfirmActionButton
      label={isSelf ? "Покинути поїздку" : "Вилучити"}
      title={isSelf ? "Покинути поїздку?" : `Вилучити ${member.name}?`}
      description={
        isSelf
          ? "Ви втратите доступ до плану й витрат цієї поїздки."
          : "Учасник втратить доступ до поїздки. Вилучити можна лише того, хто не має витрат і розрахунків."
      }
      confirmLabel={isSelf ? "Покинути" : "Вилучити"}
      action={removeMember}
    />
  );
}
