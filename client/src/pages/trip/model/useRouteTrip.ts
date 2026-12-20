import { useParams } from "react-router";

import { useTripQuery } from "@/entities/trip";

export function useRouteTrip() {
  const { tripId = "" } = useParams();
  return useTripQuery(tripId);
}
