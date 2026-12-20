import { useParams } from "react-router";

import { useTripQuery } from "@/entities/trip";
import { TripForm, toTripFormValues } from "@/features/trip-editor";
import { ROUTES } from "@/shared/config";
import { useDocumentTitle, useTransitionNavigate } from "@/shared/lib";
import { Card, EmptyState, ErrorState, Loader, PageHeader } from "@/shared/ui";

export function TripEditPage() {
  const { tripId = "" } = useParams();
  const navigate = useTransitionNavigate();
  const { data: trip, error, isPending, refetch } = useTripQuery(tripId);
  useDocumentTitle(trip ? `Редагування: ${trip.title}` : "Редагування поїздки");

  if (isPending) {
    return <Loader />;
  }
  if (error) {
    return <ErrorState error={error} onRetry={() => void refetch()} />;
  }
  if (trip.myRole !== "owner") {
    return <EmptyState title="Недостатньо прав" description="Редагувати поїздку може лише її організатор." />;
  }
  return (
    <>
      <PageHeader title="Редагування поїздки" subtitle={trip.title} />
      <Card>
        <TripForm tripId={trip.id} initialValues={toTripFormValues(trip)} onCancel={() => void navigate(ROUTES.trip(trip.id), { direction: "back" })} />
      </Card>
    </>
  );
}
