ALTER TABLE "trips"
  ADD CONSTRAINT "trips_dates_order_check" CHECK ("end_date" >= "start_date"),
  ADD CONSTRAINT "trips_budget_non_negative_check" CHECK ("budget" IS NULL OR "budget" >= 0);

CREATE UNIQUE INDEX "trip_members_single_owner_key" ON "trip_members"("trip_id") WHERE "role" = 'owner';

ALTER TABLE "activities"
  ADD CONSTRAINT "activities_time_format_check" CHECK ("time" IS NULL OR "time" ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$');

ALTER TABLE "expenses"
  ADD CONSTRAINT "expenses_amount_positive_check" CHECK ("amount" > 0);

ALTER TABLE "expense_shares"
  ADD CONSTRAINT "expense_shares_amount_non_negative_check" CHECK ("amount" >= 0);

ALTER TABLE "settlements"
  ADD CONSTRAINT "settlements_amount_positive_check" CHECK ("amount" > 0),
  ADD CONSTRAINT "settlements_distinct_members_check" CHECK ("from_user_id" <> "to_user_id");
