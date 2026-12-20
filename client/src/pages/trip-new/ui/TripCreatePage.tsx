
import { TripForm } from "@/features/trip-editor";
import { ROUTES } from "@/shared/config";
import { useDocumentTitle, useTransitionNavigate } from "@/shared/lib";
import { Card, PageHeader } from "@/shared/ui";

export function TripCreatePage() {
  useDocumentTitle("Нова поїздка");
  const navigate = useTransitionNavigate();
  return (
    <>
      <PageHeader title="Нова поїздка" subtitle="Ви станете організатором і зможете запросити учасників" />
      <Card>
        <TripForm onCancel={() => void navigate(ROUTES.trips, { direction: "back" })} />
      </Card>
    </>
  );
}
