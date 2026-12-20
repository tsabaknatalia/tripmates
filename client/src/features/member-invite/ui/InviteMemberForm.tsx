import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { memberInviteSchema, type MemberInviteInput } from "@tripmates/shared";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { memberApi } from "@/entities/member";
import { tripKeys } from "@/entities/trip";
import { applyServerErrors, bindField } from "@/shared/lib";
import { Button, Form, FormActions, FormAlert, TextField } from "@/shared/ui";

import styles from "./InviteMemberForm.module.css";

import type { z } from "zod";

export function InviteMemberForm({ tripId }: { tripId: string }) {
  const queryClient = useQueryClient();
  const [notice, setNotice] = useState("");
  const invite = useMutation({
    mutationFn: (input: MemberInviteInput) => memberApi.invite(tripId, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripKeys.detail(tripId) }),
  });
  const { register, handleSubmit, setError, reset, formState } = useForm<z.input<typeof memberInviteSchema>, unknown, MemberInviteInput>({
    resolver: zodResolver(memberInviteSchema),
    defaultValues: { email: "" },
  });
  const field = bindField(register, formState.errors);

  const onSubmit = handleSubmit(async (values) => {
    setNotice("");
    try {
      const member = await invite.mutateAsync(values);
      reset();
      setNotice(`${member.name} тепер учасник поїздки`);
    } catch (error) {
      applyServerErrors(error, setError, ["email"]);
    }
  });

  return (
    <Form onSubmit={(event) => void onSubmit(event)} aria-label="Запросити учасника">
      <FormAlert message={formState.errors.root?.server?.message} />
      <TextField label="Пошта зареєстрованого користувача" type="email" autoComplete="off" required {...field("email")} />
      <p role="status" aria-live="polite" className={styles.notice}>
        {notice}
      </p>
      <FormActions>
        <Button type="submit" isLoading={formState.isSubmitting}>
          Запросити
        </Button>
      </FormActions>
    </Form>
  );
}
