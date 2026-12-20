import { httpClient } from "@/shared/api";

import type { Activity, ActivityInput } from "@tripmates/shared";

const base = (tripId: string) => `/trips/${tripId}/activities`;

export const activityApi = {
  list: async (tripId: string): Promise<Activity[]> => (await httpClient.get<Activity[]>(base(tripId))).data,
  get: async (tripId: string, activityId: string): Promise<Activity> =>
    (await httpClient.get<Activity>(`${base(tripId)}/${activityId}`)).data,
  create: async (tripId: string, input: ActivityInput): Promise<Activity> =>
    (await httpClient.post<Activity>(base(tripId), input)).data,
  update: async (tripId: string, activityId: string, input: ActivityInput): Promise<Activity> =>
    (await httpClient.put<Activity>(`${base(tripId)}/${activityId}`, input)).data,
  remove: async (tripId: string, activityId: string): Promise<void> => {
    await httpClient.delete(`${base(tripId)}/${activityId}`);
  },
};
