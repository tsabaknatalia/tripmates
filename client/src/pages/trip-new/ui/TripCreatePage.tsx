import { useNavigate } from "react-router";

import { TripForm } from "@/features/trip-editor";
import { ROUTES } from "@/shared/config";
import { useDocumentTitle } from "@/shared/lib";
import { Card, PageHeader } from "@/shared/ui";

export function TripCreatePage() {
  useDocumentTitle("Нова поїздка");
  const navigate = useNavigate();
  return (
    <>
      <PageHeader title="Нова поїздка" subtitle="Ви станете організатором і зможете запросити учасників" />
      <Card>
        <TripForm onCancel={() => void navigate(ROUTES.trips)} />
      </Card>
    </>
  );
}
