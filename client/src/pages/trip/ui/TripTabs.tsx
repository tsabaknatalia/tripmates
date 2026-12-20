import { MemberList } from "@/widgets/member-list";
import { TripOverview } from "@/widgets/trip-overview";

import { useRouteTrip } from "../model/useRouteTrip";

export function TripOverviewTab() {
  const { data: trip } = useRouteTrip();
  return trip ? <TripOverview trip={trip} /> : null;
}

export function TripMembersTab() {
  const { data: trip } = useRouteTrip();
  return trip ? <MemberList trip={trip} /> : null;
}
