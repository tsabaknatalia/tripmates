import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { toMemberOptions } from "@/entities/member";
import { applyServerErrors, bindField, todayIso } from "@/shared/lib";
import { Button, Form, FormActions, FormAlert, FormRow, SelectField, TextField } from "@/shared/ui";

import {
  SETTLEMENT_FORM_FIELDS,
  settlementFormSchema,
  type SettlementFormOutput,
  type SettlementFormValues,
} from "../model/settlementFormSchema";
import { useCreateSettlement } from "../model/useCreateSettlement";

import type { TripDetails } from "@tripmates/shared";

export function SettlementForm({ trip }: { trip: TripDetails }) {
  const createSettlement = useCreateSettlement(trip.id);
  const { register, handleSubmit, setError, reset, formState } = useForm<SettlementFormValues, unknown, SettlementFormOutput>({
    resolver: zodResolver(settlementFormSchema),
    mode: "onTouched",
    defaultValues: { fromUserId: "", toUserId: "", amount: "", paidOn: todayIso(), note: "" },
  });
  const field = bindField(register, formState.errors);
  const memberOptions = toMemberOptions(trip.members);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await createSettlement.mutateAsync(values);
      reset();
    } catch (error) {
      applyServerErrors(error, setError, SETTLEMENT_FORM_FIELDS);
    }
  });

  return (
    <Form onSubmit={(event) => void onSubmit(event)} aria-label="Записати переказ">
      <FormAlert message={formState.errors.root?.server?.message} />
      <FormRow columns={2}>
        <SelectField label="Хто переказав" placeholder="Оберіть учасника" options={memberOptions} required {...field("fromUserId")} />
        <SelectField label="Кому" placeholder="Оберіть учасника" options={memberOptions} required {...field("toUserId")} />
      </FormRow>
      <FormRow columns={2}>
        <TextField label={`Сума, ${trip.currency}`} inputMode="decimal" required {...field("amount")} />
        <TextField label="Дата" type="date" required {...field("paidOn")} />
      </FormRow>
      <TextField label="Коментар" hint="Необовʼязково" {...field("note")} />
      <FormActions>
        <Button type="submit" isLoading={formState.isSubmitting}>
          Записати переказ
        </Button>
      </FormActions>
    </Form>
  );
}
