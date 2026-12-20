CREATE FUNCTION "check_expense_shares_total"() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE
  target_expense_id uuid;
BEGIN
  IF TG_TABLE_NAME = 'expenses' THEN
    target_expense_id := NEW."id";
  ELSE
    target_expense_id := COALESCE(NEW."expense_id", OLD."expense_id");
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "expenses" e
    WHERE e."id" = target_expense_id
      AND e."amount" <> (SELECT COALESCE(SUM(s."amount"), 0) FROM "expense_shares" s WHERE s."expense_id" = e."id")
  ) THEN
    RAISE EXCEPTION 'Сума часток витрати % не дорівнює сумі витрати', target_expense_id
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NULL;
END;
$$;

CREATE CONSTRAINT TRIGGER "expenses_shares_total_check"
  AFTER INSERT OR UPDATE OF "amount" ON "expenses"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW EXECUTE FUNCTION "check_expense_shares_total"();

CREATE CONSTRAINT TRIGGER "expense_shares_total_check"
  AFTER INSERT OR UPDATE OR DELETE ON "expense_shares"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW EXECUTE FUNCTION "check_expense_shares_total"();
