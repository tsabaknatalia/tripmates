import { TripCard, useTripsQuery } from "@/entities/trip";
import { TripFilters, useTripListParams } from "@/features/trip-filters";
import { ROUTES } from "@/shared/config";
import { cx } from "@/shared/lib";
import { ButtonLink, EmptyState, ErrorState, Pagination } from "@/shared/ui";

import styles from "./TripList.module.css";
import { TripListSkeleton } from "./TripListSkeleton";

import type { Paginated, TripSummary } from "@tripmates/shared";

function TripGrid({ data, isFetching }: { data: Paginated<TripSummary>; isFetching: boolean }) {
  return (
    <>
      <p className={styles.summary} role="status">
        Знайдено поїздок: {data.total}
      </p>
      <ul className={cx(styles.grid, "motion-stagger", isFetching && styles.fetching)} aria-busy={isFetching}>
        {data.items.map((trip) => (
          <li key={trip.id}>
            <TripCard trip={trip} />
          </li>
        ))}
      </ul>
    </>
  );
}

export function TripList() {
  const { query, update, reset } = useTripListParams();
  const { data, error, isPending, isFetching, refetch } = useTripsQuery(query);
  const hasFilters = Boolean(query.search ?? query.status);

  const renderContent = () => {
    if (isPending) {
      return <TripListSkeleton />;
    }
    if (error) {
      return <ErrorState error={error} onRetry={() => void refetch()} />;
    }
    if (data.items.length === 0) {
      return hasFilters ? (
        <EmptyState title="Нічого не знайдено" description="Спробуйте змінити пошук або фільтри." />
      ) : (
        <EmptyState
          title="Поки що немає поїздок"
          description="Створіть першу поїздку та запросіть друзів."
          action={<ButtonLink to={ROUTES.tripNew}>Створити поїздку</ButtonLink>}
        />
      );
    }
    return <TripGrid data={data} isFetching={isFetching} />;
  };

  return (
    <>
      <TripFilters query={query} onChange={update} onReset={reset} />
      {renderContent()}
      {data ? <Pagination page={data.page} totalPages={data.totalPages} onPageChange={(page) => { update({ page }); }} /> : null}
    </>
  );
}
