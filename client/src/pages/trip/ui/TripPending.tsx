import { useLocation } from "react-router";

import { TRIP_CARD_TRANSITION } from "@/shared/config";
import { Loader, PageHeader } from "@/shared/ui";

function titleFrom(state: unknown): string | null {
  return typeof state === "object" && state !== null && "title" in state && typeof state.title === "string" ? state.title : null;
}

export function TripPending() {
  const title = titleFrom(useLocation().state);
  return (
    <>
      {title ? (
        <div style={{ viewTransitionName: TRIP_CARD_TRANSITION }}>
          <PageHeader title={title} />
        </div>
      ) : null}
      <Loader label="Завантаження поїздки…" />
    </>
  );
}
