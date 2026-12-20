import { useParams } from "react-router";

import { useActivityQuery } from "@/entities/activity";
import { ActivityForm, toActivityFormValues } from "@/features/activity-editor";
import { ROUTES } from "@/shared/config";
import { todayIso, useTransitionNavigate } from "@/shared/lib";
import { Card, ErrorState, Loader } from "@/shared/ui";

import { useRouteTrip } from "../model/useRouteTrip";

import type { Activity, TripDetails } from "@tripmates/shared";

function defaultDate(trip: TripDetails): string {
  const today = todayIso();
  return today >= trip.startDate && today <= trip.endDate ? today : trip.startDate;
}

function EditorCard({ trip, activity }: { trip: TripDetails; activity?: Activity }) {
  const navigate = useTransitionNavigate();
  return (
    <Card as="section" aria-labelledby="activity-editor-title">
      <h2 id="activity-editor-title">{activity ? "Редагування пункту плану" : "Новий пункт плану"}</h2>
      <ActivityForm
        trip={trip}
        activityId={activity?.id}
        initialValues={toActivityFormValues(activity, defaultDate(trip))}
        onCancel={() => void navigate(ROUTES.tripPlan(trip.id), { direction: "back" })}
      />
    </Card>
  );
}

function EditActivity({ trip, activityId }: { trip: TripDetails; activityId: string }) {
  const { data, error, isPending, refetch } = useActivityQuery(trip.id, activityId);
  if (isPending) {
    return <Loader />;
  }
  if (error) {
    return <ErrorState error={error} onRetry={() => void refetch()} />;
  }
  return <EditorCard trip={trip} activity={data} />;
}

export function ActivityEditorPage() {
  const { activityId } = useParams();
  const { data: trip } = useRouteTrip();
  if (!trip) {
    return null;
  }
  return activityId ? <EditActivity trip={trip} activityId={activityId} /> : <EditorCard trip={trip} />;
}
