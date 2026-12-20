import { useState } from "react";

import { ExpenseRow, useExpensesQuery } from "@/entities/expense";
import { createMemberLookup } from "@/entities/member";
import { selectSessionUser, useSessionStore } from "@/entities/session";
import { DeleteExpenseButton } from "@/features/expense-delete";
import { ExpenseFilters } from "@/features/expense-filters";
import { ROUTES } from "@/shared/config";
import { canModifyRecord, cx, formatMoney } from "@/shared/lib";
import { ButtonLink, Card, EmptyState, ErrorState, Skeleton } from "@/shared/ui";

import styles from "./ExpenseList.module.css";

import type { Expense, ExpenseListQuery, TripDetails } from "@tripmates/shared";

function ExpenseActions({ expense, trip }: { expense: Expense; trip: TripDetails }) {
  const viewer = useSessionStore(selectSessionUser);
  if (!canModifyRecord({ authorId: expense.createdById, viewerId: viewer?.id, isOwner: trip.myRole === "owner" })) {
    return null;
  }
  return (
    <>
      <ButtonLink to={ROUTES.expenseEdit(trip.id, expense.id)} variant="secondary" size="small">
        Редагувати
      </ButtonLink>
      <DeleteExpenseButton expense={expense} />
    </>
  );
}

function ExpenseItems({ expenses, trip }: { expenses: Expense[]; trip: TripDetails }) {
  const nameOf = createMemberLookup(trip.members);
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return (
    <>
      <p className={styles.total} role="status">
        Разом: {formatMoney(total, trip.currency)} ({expenses.length})
      </p>
      <ul className={cx(styles.list, "motion-stagger")}>
        {expenses.map((expense) => (
          <li key={expense.id}>
            <ExpenseRow
              expense={expense}
              currency={trip.currency}
              payerName={nameOf(expense.paidById)}
              actions={<ExpenseActions expense={expense} trip={trip} />}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

export function ExpenseList({ trip }: { trip: TripDetails }) {
  const [query, setQuery] = useState<ExpenseListQuery>({});
  const { data, error, isPending, refetch } = useExpensesQuery(trip.id, query);

  const renderContent = () => {
    if (isPending) {
      return <Skeleton height="12rem" />;
    }
    if (error) {
      return <ErrorState error={error} onRetry={() => void refetch()} />;
    }
    if (data.length === 0) {
      return <EmptyState title="Витрат не знайдено" description="Додайте витрату або змініть фільтри." />;
    }
    return <ExpenseItems expenses={data} trip={trip} />;
  };

  return (
    <Card as="section" aria-label="Витрати поїздки">
      <ExpenseFilters query={query} members={trip.members} onChange={setQuery} />
      <div className={styles.toolbar}>
        <ButtonLink to={ROUTES.expenseNew(trip.id)}>Додати витрату</ButtonLink>
      </div>
      {renderContent()}
    </Card>
  );
}
