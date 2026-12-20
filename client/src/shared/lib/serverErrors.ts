import { ApiError } from "@/shared/api";

import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

export function applyServerErrors<T extends FieldValues>(error: unknown, setError: UseFormSetError<T>, fieldNames: readonly string[]) {
  const apiError = error instanceof ApiError ? error : null;
  const fieldEntries = Object.entries(apiError?.fields ?? {}).filter(([name]) => fieldNames.some((field) => name.startsWith(field)));
  fieldEntries.forEach(([name, message]) => {
    setError(name as Path<T>, { type: "server", message });
  });
  if (fieldEntries.length === 0) {
    setError("root.server", { type: "server", message: apiError?.message ?? "Не вдалося зберегти. Спробуйте ще раз" });
  }
}
