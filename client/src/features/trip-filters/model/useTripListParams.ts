import { tripListQuerySchema, type TripListQuery } from "@tripmates/shared";
import { useSearchParams } from "react-router";

type Editable = Partial<Pick<TripListQuery, "search" | "status" | "sortBy" | "order" | "page">>;

const DEFAULTS = tripListQuerySchema.parse({});

function parseParams(params: URLSearchParams): TripListQuery {
  const result = tripListQuerySchema.safeParse(Object.fromEntries(params));
  return result.success ? result.data : DEFAULTS;
}

function toParams(query: TripListQuery): Record<string, string> {
  const entries = Object.entries(query).filter(
    ([key, value]) => value !== undefined && value !== "" && DEFAULTS[key as keyof TripListQuery] !== value,
  );
  return Object.fromEntries(entries.map(([key, value]) => [key, String(value)]));
}

export function useTripListParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = parseParams(searchParams);

  const update = (changes: Editable) => {
    const next = { ...query, page: 1, ...changes };
    setSearchParams(toParams(next), { replace: true });
  };

  const reset = () => {
    setSearchParams({}, { replace: true });
  };

  return { query, update, reset };
}
