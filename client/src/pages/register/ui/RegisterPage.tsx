import { Link } from "react-router";

import { RegisterForm } from "@/features/auth-register";
import { ROUTES } from "@/shared/config";
import { useDocumentTitle } from "@/shared/lib";
import { FormPanel } from "@/shared/ui";

export function RegisterPage() {
  useDocumentTitle("Реєстрація");
  return (
    <FormPanel
      title="Створення акаунта"
      footer={
        <p>
          Уже маєте акаунт? <Link to={ROUTES.login} viewTransition>Увійдіть</Link>
        </p>
      }
    >
      <RegisterForm />
    </FormPanel>
  );
}
