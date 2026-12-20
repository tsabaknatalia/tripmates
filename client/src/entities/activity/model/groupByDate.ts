import type { Activity } from "@tripmates/shared";

export interface ActivityDay {
  date: string;
  activities: Activity[];
}

export function groupByDate(activities: readonly Activity[]): ActivityDay[] {
  const days = new Map<string, Activity[]>();
  for (const activity of activities) {
    days.set(activity.date, [...(days.get(activity.date) ?? []), activity]);
  }
  return [...days.entries()].map(([date, items]) => ({ date, activities: items }));
}
