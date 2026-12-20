import { get, type FieldErrors, type FieldValues, type Path, type UseFormRegister } from "react-hook-form";

function messageOf(fieldError: unknown): string | undefined {
  if (typeof fieldError === "object" && fieldError !== null && "message" in fieldError && typeof fieldError.message === "string") {
    return fieldError.message;
  }
  return undefined;
}

export function errorMessageAt<T extends FieldValues>(errors: FieldErrors<T>, name: string): string | undefined {
  const fieldError: unknown = get(errors, name);
  const rootError: unknown = get(errors, `${name}.root`);
  return messageOf(fieldError) ?? messageOf(rootError);
}

export function bindField<T extends FieldValues>(register: UseFormRegister<T>, errors: FieldErrors<T>) {
  return (name: Path<T>) => {
    const fieldError: unknown = get(errors, name);
    return { ...register(name), error: messageOf(fieldError) };
  };
}
