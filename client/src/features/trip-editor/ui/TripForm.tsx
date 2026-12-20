import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { CURRENCY_LABELS, TRIP_STATUS_LABELS } from "@/entities/trip";
import { applyServerErrors, bindField } from "@/shared/lib";
import { Button, Form, FormActions, FormAlert, FormRow, SelectField, TextAreaField, TextField, toSelectOptions } from "@/shared/ui";

import { EMPTY_TRIP_FORM, TRIP_FORM_FIELDS, tripFormSchema, type TripFormOutput, type TripFormValues } from "../model/tripFormSchema";
import { useSaveTrip } from "../model/useSaveTrip";

interface TripFormProps {
  tripId?: string;
  initialValues?: TripFormValues;
  onCancel: () => void;
}

export function TripForm({ tripId, initialValues = EMPTY_TRIP_FORM, onCancel }: TripFormProps) {
  const saveTrip = useSaveTrip(tripId);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TripFormValues, unknown, TripFormOutput>({
    resolver: zodResolver(tripFormSchema),
    mode: "onTouched",
    defaultValues: initialValues,
  });

  const field = bindField(register, errors);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await saveTrip.mutateAsync(values);
    } catch (error) {
      applyServerErrors(error, setError, TRIP_FORM_FIELDS);
    }
  });

  return (
    <Form onSubmit={(event) => void onSubmit(event)} aria-label={tripId ? "Редагування поїздки" : "Нова поїздка"}>
      <FormAlert message={errors.root?.server?.message} />
      <FormRow columns={2}>
        <TextField label="Назва" required {...field("title")} />
        <TextField label="Місце призначення" required {...field("destination")} />
      </FormRow>
      <FormRow columns={2}>
        <TextField label="Дата початку" type="date" required {...field("startDate")} />
        <TextField label="Дата завершення" type="date" required {...field("endDate")} />
      </FormRow>
      <FormRow columns={3}>
        <TextField label="Бюджет" inputMode="decimal" hint="Необовʼязково" {...field("budget")} />
        <SelectField label="Валюта" options={toSelectOptions(CURRENCY_LABELS)} {...field("currency")} />
        <SelectField label="Статус" options={toSelectOptions(TRIP_STATUS_LABELS)} {...field("status")} />
      </FormRow>
      <TextAreaField label="Опис" hint="До 1000 символів" {...field("description")} />
      <FormActions>
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Скасувати
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {tripId ? "Зберегти зміни" : "Створити поїздку"}
        </Button>
      </FormActions>
    </Form>
  );
}
