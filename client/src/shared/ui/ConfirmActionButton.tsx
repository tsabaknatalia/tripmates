import { useState } from "react";

import { toApiError } from "@/shared/api";

import { Button } from "./Button";
import { ConfirmDialog } from "./ConfirmDialog";

interface ConfirmActionButtonProps {
  label: string;
  title: string;
  description: string;
  confirmLabel: string;
  action: () => Promise<unknown>;
}

export function ConfirmActionButton({ label, title, description, confirmLabel, action }: ConfirmActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();

  const confirm = async () => {
    setIsPending(true);
    setErrorMessage(undefined);
    try {
      await action();
      setIsOpen(false);
    } catch (error) {
      setErrorMessage(toApiError(error).message);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <Button variant="danger" size="small" onClick={() => { setIsOpen(true); }}>
        {label}
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        title={title}
        description={description}
        confirmLabel={confirmLabel}
        isPending={isPending}
        errorMessage={errorMessage}
        onConfirm={() => void confirm()}
        onCancel={() => { setIsOpen(false); setErrorMessage(undefined); }}
      />
    </>
  );
}
