import { ActivityItem, groupByDate, useActivitiesQuery, type ActivityDay } from "@/entities/activity";
import { selectSessionUser, useSessionStore } from "@/entities/session";
import { DeleteActivityButton } from "@/features/activity-delete";
import { ROUTES } from "@/shared/config";
import { canModifyRecord, cx, formatDate } from "@/shared/lib";
import { ButtonLink, Card, EmptyState, ErrorState, Skeleton } from "@/shared/ui";

import styles from "./ActivityPlan.module.css";

import type { TripDetails } from "@tripmates/shared";

function PlanDay({ day, trip, viewerId }: { day: ActivityDay; trip: TripDetails; viewerId: string | undefined }) {
  const headingId = `day-${day.date}`;
  return (
    <Card as="section" aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.dayTitle}>
        {formatDate(day.date)}
      </h2>
      {day.activities.map((activity) => (
        <ActivityItem
          key={activity.id}
          activity={activity}
          actions={
            canModifyRecord({ authorId: activity.createdById, viewerId, isOwner: trip.myRole === "owner" }) ? (
              <>
                <ButtonLink to={ROUTES.activityEdit(trip.id, activity.id)} variant="secondary" size="small">
                  Редагувати
                </ButtonLink>
                <DeleteActivityButton activity={activity} />
              </>
            ) : null
          }
        />
      ))}
    </Card>
  );
}

export function ActivityPlan({ trip }: { trip: TripDetails }) {
  const viewer = useSessionStore(selectSessionUser);
  const { data, error, isPending, refetch } = useActivitiesQuery(trip.id);
  const addLink = <ButtonLink to={ROUTES.activityNew(trip.id)}>Додати пункт</ButtonLink>;

  if (isPending) {
    return <Skeleton height="14rem" />;
  }
  if (error) {
    return <ErrorState error={error} onRetry={() => void refetch()} />;
  }
  if (data.length === 0) {
    return <EmptyState title="План ще порожній" description="Додайте перший пункт: екскурсію, переїзд чи вечерю." action={addLink} />;
  }
  return (
    <>
      <div className={styles.toolbar}>{addLink}</div>
      <div className={cx(styles.days, "motion-stagger")}>
        {groupByDate(data).map((day) => (
          <PlanDay key={day.date} day={day} trip={trip} viewerId={viewer?.id} />
        ))}
      </div>
    </>
  );
}
