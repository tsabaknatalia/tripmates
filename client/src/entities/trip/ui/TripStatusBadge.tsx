import { Badge } from "@/shared/ui";

import { TRIP_STATUS_LABELS, TRIP_STATUS_TONES } from "../model/labels";

import type { TripStatus } from "@tripmates/shared";

export function TripStatusBadge({ status }: { status: TripStatus }) {
  return <Badge tone={TRIP_STATUS_TONES[status]}>{TRIP_STATUS_LABELS[status]}</Badge>;
}
