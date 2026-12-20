import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ACTIVITY_CATEGORY_LABELS } from "@/entities/activity";
import { applyServerErrors, bindField } from "@/shared/lib";
import { Button, Form, FormActions, FormAlert, FormRow, SelectField, TextAreaField, TextField, toSelectOptions } from "@/shared/ui";

import {
  ACTIVITY_FORM_FIELDS,
  activityFormSchema,
  type ActivityFormOutput,
  type ActivityFormValues,
} from "../model/activityFormSchema";
import { useSaveActivity } from "../model/useSaveActivity";

import type { TripDetails } from "@tripmates/shared";

interface ActivityFormProps {
  trip: TripDetails;
  activityId?: string | undefined;
  initialValues: ActivityFormValues;
  onCancel: () => void;
}

export function ActivityForm({ trip, activityId, initialValues, onCancel }: ActivityFormProps) {
  const saveActivity = useSaveActivity(trip.id, activityId);
  const { register, handleSubmit, setError, formState } = useForm<ActivityFormValues, unknown, ActivityFormOutput>({
    resolver: zodResolver(activityFormSchema),
    mode: "onTouched",
    defaultValues: initialValues,
  });
  const field = bindField(register, formState.errors);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await saveActivity.mutateAsync(values);
    } catch (error) {
      applyServerErrors(error, setError, ACTIVITY_FORM_FIELDS);
    }
  });

  return (
    <Form onSubmit={(event) => void onSubmit(event)} aria-label={activityId ? "Редагування пункту плану" : "Новий пункт плану"}>
      <FormAlert message={formState.errors.root?.server?.message} />
      <FormRow columns={2}>
        <TextField label="Назва" required {...field("title")} />
        <SelectField label="Категорія" options={toSelectOptions(ACTIVITY_CATEGORY_LABELS)} {...field("category")} />
      </FormRow>
      <FormRow columns={3}>
        <TextField label="Дата" type="date" required min={trip.startDate} max={trip.endDate} {...field("date")} />
        <TextField label="Час" type="time" hint="Необовʼязково" {...field("time")} />
        <TextField label="Місце" hint="Необовʼязково" {...field("location")} />
      </FormRow>
      <TextAreaField label="Нотатки" hint="До 500 символів" {...field("notes")} />
      <FormActions>
        <Button variant="secondary" onClick={onCancel} disabled={formState.isSubmitting}>
          Скасувати
        </Button>
        <Button type="submit" isLoading={formState.isSubmitting}>
          {activityId ? "Зберегти" : "Додати до плану"}
        </Button>
      </FormActions>
    </Form>
  );
}
