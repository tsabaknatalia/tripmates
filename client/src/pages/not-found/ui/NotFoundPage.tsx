import { ROUTES } from "@/shared/config";
import { useDocumentTitle } from "@/shared/lib";
import { ButtonLink, EmptyState, PageHeader } from "@/shared/ui";

export function NotFoundPage() {
  useDocumentTitle("Сторінку не знайдено");
  return (
    <>
      <PageHeader title="Сторінку не знайдено" />
      <EmptyState
        title="Такої адреси не існує"
        description="Можливо, посилання застаріло або містить помилку."
        action={<ButtonLink to={ROUTES.home}>На головну</ButtonLink>}
      />
    </>
  );
}
