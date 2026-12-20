import { idSchema } from "@tripmates/shared";
import { z } from "zod";

export const tripParamsSchema = z.object({ tripId: idSchema });
export const memberParamsSchema = tripParamsSchema.extend({ userId: idSchema });
export const activityParamsSchema = tripParamsSchema.extend({ activityId: idSchema });
export const expenseParamsSchema = tripParamsSchema.extend({ expenseId: idSchema });
export const settlementParamsSchema = tripParamsSchema.extend({ settlementId: idSchema });
