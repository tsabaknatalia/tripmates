import { NavLink, useLocation } from "react-router";

import { TripStatusBadge } from "@/entities/trip";
import { DeleteTripButton } from "@/features/trip-delete";
import { ROUTES, TRIP_CARD_TRANSITION } from "@/shared/config";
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

function activeTabIndex(tabs: { to: string }[], pathname: string): number {
  const index = tabs.findLastIndex((tab) => pathname.startsWith(tab.to));
  return Math.max(index, 0);
}

export function TripHeader({ trip }: { trip: TripDetails }) {
  const isOwner = trip.myRole === "owner";
  const { pathname } = useLocation();
  const tabs = tabsFor(trip.id);
  const activeIndex = activeTabIndex(tabs, pathname);
  return (
    <>
      <div style={{ viewTransitionName: TRIP_CARD_TRANSITION }}>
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
      </div>
      <nav aria-label="Розділи поїздки">
        <ul className={styles.tabs}>
          {tabs.map((tab, index) => (
            <li key={tab.to}>
              <NavLink
                to={tab.to}
                end={tab.isEnd}
                className={tabClass}
                viewTransition
                data-nav-direction={index < activeIndex ? "back" : "forward"}
              >
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
