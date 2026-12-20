import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@tripmates/shared";
import { useForm } from "react-hook-form";

import { applyServerErrors } from "@/shared/lib";
import { Button, Form, FormAlert, TextField } from "@/shared/ui";

import { useLogin } from "../model/useLogin";

import type { z } from "zod";

type LoginFormValues = z.input<typeof loginSchema>;

export function LoginForm() {
  const login = useLogin();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues, unknown, LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login(values);
    } catch (error) {
      applyServerErrors(error, setError, ["email", "password"]);
    }
  });

  return (
    <Form onSubmit={(event) => void onSubmit(event)} aria-label="Вхід">
      <FormAlert message={errors.root?.server?.message} />
      <TextField label="Електронна пошта" type="email" autoComplete="email" required error={errors.email?.message} {...register("email")} />
      <TextField
        label="Пароль"
        type="password"
        autoComplete="current-password"
        required
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" isFullWidth isLoading={isSubmitting}>
        Увійти
      </Button>
    </Form>
  );
}
