import { zodResolver } from "@hookform/resolvers/zod";
import { PASSWORD_MIN_LENGTH } from "@tripmates/shared";
import { useForm } from "react-hook-form";

import { applyServerErrors, bindField } from "@/shared/lib";
import { Button, Form, FormAlert, TextField } from "@/shared/ui";

import { REGISTER_FIELDS, registerFormSchema, type RegisterFormOutput, type RegisterFormValues } from "../model/registerFormSchema";
import { useRegister } from "../model/useRegister";

export function RegisterForm() {
  const registerAccount = useRegister();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues, unknown, RegisterFormOutput>({
    resolver: zodResolver(registerFormSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const field = bindField(register, errors);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerAccount(values);
    } catch (error) {
      applyServerErrors(error, setError, REGISTER_FIELDS);
    }
  });

  return (
    <Form onSubmit={(event) => void onSubmit(event)} aria-label="Реєстрація">
      <FormAlert message={errors.root?.server?.message} />
      <TextField label="Імʼя" autoComplete="name" required {...field("name")} />
      <TextField label="Електронна пошта" type="email" autoComplete="email" required {...field("email")} />
      <TextField
        label="Пароль"
        type="password"
        autoComplete="new-password"
        required
        hint={`Щонайменше ${String(PASSWORD_MIN_LENGTH)} символів, хоча б одна літера й цифра`}
        {...field("password")}
      />
      <TextField
        label="Повторіть пароль"
        type="password"
        autoComplete="new-password"
        required
        {...field("confirmPassword")}
      />
      <Button type="submit" isFullWidth isLoading={isSubmitting}>
        Зареєструватися
      </Button>
    </Form>
  );
}
