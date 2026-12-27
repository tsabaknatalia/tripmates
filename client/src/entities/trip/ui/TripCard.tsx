import { Link, useViewTransitionState } from "react-router";

import { ROUTES, TRIP_CARD_TRANSITION } from "@/shared/config";
import { formatDateRange, formatMoney, todayIso } from "@/shared/lib";
import { Card } from "@/shared/ui";

import { describeCountdown } from "../lib/countdown";

import styles from "./TripCard.module.css";
import { TripStatusBadge } from "./TripStatusBadge";

import type { TripSummary } from "@tripmates/shared";

export function TripCard({ trip }: { trip: TripSummary }) {
  const spent = formatMoney(trip.totalSpent, trip.currency);
  const isOpening = useViewTransitionState(ROUTES.trip(trip.id));
  return (
    <Card as="article" className={styles.card} style={{ viewTransitionName: isOpening ? TRIP_CARD_TRANSITION : "none" }}>
      <div className={styles.top}>
        <h2 className={styles.title}>
          <Link className={styles.link} to={ROUTES.trip(trip.id)} state={{ title: trip.title }} viewTransition>
            {trip.title}
          </Link>
        </h2>
        <TripStatusBadge status={trip.status} />
      </div>
      <dl className={styles.meta}>
        <dt>Куди</dt>
        <dd>{trip.destination}</dd>
        <dt>Коли</dt>
        <dd>{formatDateRange(trip.startDate, trip.endDate)}</dd>
        <dt>Учасники</dt>
        <dd>{trip.memberCount}</dd>
        <dt>Витрачено</dt>
        <dd>{trip.budget === null ? spent : `${spent} з ${formatMoney(trip.budget, trip.currency)}`}</dd>
      </dl>
      <p className={styles.countdown}>{describeCountdown({ ...trip, today: todayIso() })}</p>
    </Card>
  );
}
