import { useParams } from "react-router";

import { useExpenseQuery } from "@/entities/expense";
import { selectSessionUser, useSessionStore } from "@/entities/session";
import { ExpenseForm, toExpenseFormValues } from "@/features/expense-editor";
import { ROUTES } from "@/shared/config";
import { todayIso, useTransitionNavigate } from "@/shared/lib";
import { Card, ErrorState, Loader } from "@/shared/ui";

import { useRouteTrip } from "../model/useRouteTrip";

import type { Expense, TripDetails } from "@tripmates/shared";

function EditorCard({ trip, expense }: { trip: TripDetails; expense?: Expense }) {
  const navigate = useTransitionNavigate();
  const viewer = useSessionStore(selectSessionUser);
  const initialValues = toExpenseFormValues({ expense, members: trip.members, viewerId: viewer?.id ?? "", today: todayIso() });
  return (
    <Card as="section" aria-labelledby="expense-editor-title">
      <h2 id="expense-editor-title">{expense ? "Редагування витрати" : "Нова витрата"}</h2>
      <ExpenseForm
        trip={trip}
        expenseId={expense?.id}
        initialValues={initialValues}
        onCancel={() => void navigate(ROUTES.tripExpenses(trip.id), { direction: "back" })}
      />
    </Card>
  );
}

function EditExpense({ trip, expenseId }: { trip: TripDetails; expenseId: string }) {
  const { data, error, isPending, refetch } = useExpenseQuery(trip.id, expenseId);
  if (isPending) {
    return <Loader />;
  }
  if (error) {
    return <ErrorState error={error} onRetry={() => void refetch()} />;
  }
  return <EditorCard trip={trip} expense={data} />;
}

export function ExpenseEditorPage() {
  const { expenseId } = useParams();
  const { data: trip } = useRouteTrip();
  if (!trip) {
    return null;
  }
  return expenseId ? <EditExpense trip={trip} expenseId={expenseId} /> : <EditorCard trip={trip} />;
}
