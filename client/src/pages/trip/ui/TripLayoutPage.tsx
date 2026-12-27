import { Outlet } from "react-router";

import { useDocumentTitle } from "@/shared/lib";
import { ErrorState } from "@/shared/ui";
import { TripHeader } from "@/widgets/trip-header";

import { useRouteTrip } from "../model/useRouteTrip";

import styles from "./TripLayoutPage.module.css";
import { TripPending } from "./TripPending";

export function TripLayoutPage() {
  const { data: trip, error, isPending, refetch } = useRouteTrip();
  useDocumentTitle(trip?.title ?? "Поїздка");

  if (isPending) {
    return <TripPending />;
  }
  if (error) {
    return <ErrorState error={error} title="Не вдалося відкрити поїздку" onRetry={() => void refetch()} />;
  }
  return (
    <>
      <TripHeader trip={trip} />
      <div className={styles.tabPanel}>
        <Outlet />
      </div>
    </>
  );
}
