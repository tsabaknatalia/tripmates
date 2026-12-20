import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { EXPENSE_CATEGORY_LABELS } from "@/entities/expense";
import { toMemberOptions } from "@/entities/member";
import { applyServerErrors, bindField } from "@/shared/lib";
import { Button, Form, FormActions, FormAlert, FormRow, SelectField, TextField, toSelectOptions } from "@/shared/ui";

import { EXPENSE_FORM_FIELDS, expenseFormSchema, type ExpenseFormOutput, type ExpenseFormValues } from "../model/expenseFormSchema";
import { useSaveExpense } from "../model/useSaveExpense";

import { ExactSharesField } from "./ExactSharesField";
import { ParticipantsField } from "./ParticipantsField";
import { SplitModeField } from "./SplitModeField";

import type { TripDetails } from "@tripmates/shared";

interface ExpenseFormProps {
  trip: TripDetails;
  expenseId?: string | undefined;
  initialValues: ExpenseFormValues;
  onCancel: () => void;
}

export function ExpenseForm({ trip, expenseId, initialValues, onCancel }: ExpenseFormProps) {
  const saveExpense = useSaveExpense(trip.id, expenseId);
  const form = useForm<ExpenseFormValues, unknown, ExpenseFormOutput>({
    resolver: zodResolver(expenseFormSchema),
    mode: "onTouched",
    defaultValues: initialValues,
  });
  const { register, handleSubmit, setError, control, formState } = form;
  const splitMode = useWatch({ control, name: "splitMode" });
  const field = bindField(register, formState.errors);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await saveExpense.mutateAsync(values);
    } catch (error) {
      applyServerErrors(error, setError, EXPENSE_FORM_FIELDS);
    }
  });

  return (
    <FormProvider {...form}>
      <Form onSubmit={(event) => void onSubmit(event)} aria-label={expenseId ? "Редагування витрати" : "Нова витрата"}>
        <FormAlert message={formState.errors.root?.server?.message} />
        <FormRow columns={2}>
          <TextField label="Назва" required {...field("title")} />
          <TextField label={`Сума, ${trip.currency}`} inputMode="decimal" required placeholder="0.00" {...field("amount")} />
        </FormRow>
        <FormRow columns={3}>
          <SelectField label="Категорія" options={toSelectOptions(EXPENSE_CATEGORY_LABELS)} {...field("category")} />
          <TextField label="Дата" type="date" required {...field("spentOn")} />
          <SelectField label="Хто платив" options={toMemberOptions(trip.members)} {...field("paidById")} />
        </FormRow>
        <SplitModeField />
        {splitMode === "equal" ? (
          <ParticipantsField members={trip.members} />
        ) : (
          <ExactSharesField members={trip.members} currency={trip.currency} />
        )}
        <FormActions>
          <Button variant="secondary" onClick={onCancel} disabled={formState.isSubmitting}>
            Скасувати
          </Button>
          <Button type="submit" isLoading={formState.isSubmitting}>
            {expenseId ? "Зберегти" : "Додати витрату"}
          </Button>
        </FormActions>
      </Form>
    </FormProvider>
  );
}
