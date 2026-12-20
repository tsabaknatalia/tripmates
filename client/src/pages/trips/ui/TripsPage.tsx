import { ROUTES } from "@/shared/config";
import { useDocumentTitle } from "@/shared/lib";
import { ButtonLink, PageHeader } from "@/shared/ui";
import { TripList } from "@/widgets/trip-list";

export function TripsPage() {
  useDocumentTitle("Мої поїздки");
  return (
    <>
      <PageHeader
        title="Мої поїздки"
        subtitle="Поїздки, які ви організували або до яких вас запросили"
        actions={<ButtonLink to={ROUTES.tripNew}>Нова поїздка</ButtonLink>}
      />
      <TripList />
    </>
  );
}
