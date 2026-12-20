import { useState } from "react";

import { TRIP_STATUS_LABELS } from "@/entities/trip";
import { useDebouncedCallback } from "@/shared/lib";
import { Button, SelectField, TextField, toSelectOptions } from "@/shared/ui";

import styles from "./TripFilters.module.css";

import type { SortOrder, TripListQuery, TripSortField, TripStatus } from "@tripmates/shared";

const SORT_OPTIONS = [
  { value: "startDate:asc", label: "Найближчі спочатку" },
  { value: "startDate:desc", label: "Найпізніші спочатку" },
  { value: "title:asc", label: "За назвою" },
  { value: "createdAt:desc", label: "Нещодавно створені" },
] as const;

interface TripFiltersProps {
  query: TripListQuery;
  onChange: (changes: Partial<TripListQuery>) => void;
  onReset: () => void;
}

export function TripFilters({ query, onChange, onReset }: TripFiltersProps) {
  const [search, setSearch] = useState(query.search ?? "");
  const applySearch = useDebouncedCallback((value: string) => {
    onChange({ search: value });
  });

  const handleSearchChange = (value: string) => {
    setSearch(value);
    applySearch.run(value.trim());
  };

  const handleSortChange = (value: string) => {
    const [sortBy, order] = value.split(":") as [TripSortField, SortOrder];
    onChange({ sortBy, order });
  };

  return (
    <div role="search" className={styles.filters} aria-label="Пошук і фільтри поїздок">
      <TextField label="Пошук" type="search" placeholder="Назва або місце" value={search} onChange={(event) => { handleSearchChange(event.target.value); }} />
      <SelectField
        label="Статус"
        placeholder="Усі статуси"
        options={toSelectOptions(TRIP_STATUS_LABELS)}
        value={query.status ?? ""}
        onChange={(event) => { onChange({ status: (event.target.value || undefined) as TripStatus | undefined }); }}
      />
      <SelectField
        label="Сортування"
        options={SORT_OPTIONS}
        value={`${query.sortBy}:${query.order}`}
        onChange={(event) => { handleSortChange(event.target.value); }}
      />
      <Button
        variant="secondary"
        onClick={() => {
          applySearch.cancel();
          setSearch("");
          onReset();
        }}
      >
        Скинути
      </Button>
    </div>
  );
}
