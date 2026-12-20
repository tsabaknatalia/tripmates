import { Link } from "react-router";

import { LoginForm } from "@/features/auth-login";
import { ROUTES } from "@/shared/config";
import { useDocumentTitle } from "@/shared/lib";
import { FormPanel } from "@/shared/ui";

export function LoginPage() {
  useDocumentTitle("Вхід");
  return (
    <FormPanel
      title="Вхід до TripMates"
      footer={
        <p>
          Ще немає акаунта? <Link to={ROUTES.register} viewTransition>Зареєструйтеся</Link>
        </p>
      }
    >
      <LoginForm />
    </FormPanel>
  );
}
