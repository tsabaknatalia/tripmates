import { ActivityPlan } from "@/widgets/activity-plan";
import { BalanceBoard } from "@/widgets/balance-board";
import { ExpenseList } from "@/widgets/expense-list";
import { MemberList } from "@/widgets/member-list";
import { TripOverview } from "@/widgets/trip-overview";

import { useRouteTrip } from "../model/useRouteTrip";

export function TripOverviewTab() {
  const { data: trip } = useRouteTrip();
  return trip ? <TripOverview trip={trip} /> : null;
}

export function TripPlanTab() {
  const { data: trip } = useRouteTrip();
  return trip ? <ActivityPlan trip={trip} /> : null;
}

export function TripExpensesTab() {
  const { data: trip } = useRouteTrip();
  return trip ? <ExpenseList trip={trip} /> : null;
}

export function TripBalancesTab() {
  const { data: trip } = useRouteTrip();
  return trip ? <BalanceBoard trip={trip} /> : null;
}

export function TripMembersTab() {
  const { data: trip } = useRouteTrip();
  return trip ? <MemberList trip={trip} /> : null;
}
