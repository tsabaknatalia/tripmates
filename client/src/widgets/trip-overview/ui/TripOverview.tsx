import { describeCountdown } from "@/entities/trip";
import { cx, formatDateRange, formatMoney, todayIso } from "@/shared/lib";
import { Card, ProgressBar } from "@/shared/ui";

import styles from "./TripOverview.module.css";

import type { TripDetails } from "@tripmates/shared";

function BudgetCard({ trip }: { trip: TripDetails }) {
  const spent = formatMoney(trip.totalSpent, trip.currency);
  return (
    <Card as="section" aria-labelledby="budget-heading">
      <h2 id="budget-heading" className={styles.label}>
        Бюджет
      </h2>
      {trip.budget === null ? (
        <p className={styles.value}>Витрачено {spent}</p>
      ) : (
        <ProgressBar
          label="Використання бюджету"
          value={trip.totalSpent}
          max={trip.budget}
          valueText={`${spent} з ${formatMoney(trip.budget, trip.currency)}`}
        />
      )}
    </Card>
  );
}

export function TripOverview({ trip }: { trip: TripDetails }) {
  return (
    <div className={cx(styles.grid, "motion-stagger")}>
      <Card>
        <p className={styles.label}>Відлік</p>
        <p className={styles.value}>{describeCountdown({ ...trip, today: todayIso() })}</p>
      </Card>
      <Card>
        <p className={styles.label}>Дати</p>
        <p className={styles.value}>{formatDateRange(trip.startDate, trip.endDate)}</p>
      </Card>
      <BudgetCard trip={trip} />
      <Card as="section" className={styles.wide} aria-labelledby="description-heading">
        <h2 id="description-heading" className={styles.heading}>
          Про поїздку
        </h2>
        <p className={styles.description}>{trip.description ?? "Опис ще не додано."}</p>
      </Card>
    </div>
  );
}
