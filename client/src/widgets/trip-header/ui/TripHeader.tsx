import { NavLink } from "react-router";

import { TripStatusBadge } from "@/entities/trip";
import { DeleteTripButton } from "@/features/trip-delete";
import { ROUTES } from "@/shared/config";
import { cx, formatDateRange } from "@/shared/lib";
import { ButtonLink, PageHeader } from "@/shared/ui";

import styles from "./TripHeader.module.css";

import type { TripDetails } from "@tripmates/shared";

const tabClass = ({ isActive }: { isActive: boolean }) => cx(styles.tab, isActive && styles.active);

function tabsFor(tripId: string) {
  return [
    { to: ROUTES.trip(tripId), label: "Огляд", isEnd: true },
    { to: ROUTES.tripPlan(tripId), label: "План", isEnd: false },
    { to: ROUTES.tripExpenses(tripId), label: "Витрати", isEnd: false },
    { to: ROUTES.tripBalances(tripId), label: "Баланси", isEnd: false },
    { to: ROUTES.tripMembers(tripId), label: "Учасники", isEnd: false },
  ];
}

export function TripHeader({ trip }: { trip: TripDetails }) {
  const isOwner = trip.myRole === "owner";
  return (
    <>
      <PageHeader
        title={trip.title}
        subtitle={
          <span className={styles.subtitle}>
            <TripStatusBadge status={trip.status} />
            {trip.destination} · {formatDateRange(trip.startDate, trip.endDate)}
          </span>
        }
        actions={
          isOwner ? (
            <>
              <ButtonLink to={ROUTES.tripEdit(trip.id)} variant="secondary" size="small">
                Редагувати
              </ButtonLink>
              <DeleteTripButton tripId={trip.id} title={trip.title} />
            </>
          ) : null
        }
      />
      <nav aria-label="Розділи поїздки">
        <ul className={styles.tabs}>
          {tabsFor(trip.id).map((tab) => (
            <li key={tab.to}>
              <NavLink to={tab.to} end={tab.isEnd} className={tabClass}>
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
