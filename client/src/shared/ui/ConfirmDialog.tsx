import { useEffect, useId, useRef } from "react";

import { Button } from "./Button";
import { FormAlert } from "./FormAlert";
import styles from "./Layout.module.css";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  isPending?: boolean;
  errorMessage?: string | undefined;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog(props: ConfirmDialogProps) {
  const { isOpen, title, description, confirmLabel, isPending = false, errorMessage, onConfirm, onCancel } = props;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && dialog && !dialog.open) {
      dialog.showModal();
    }
    if (!isOpen && dialog?.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby={titleId} aria-describedby={descriptionId} onClose={onCancel}>
      <h2 id={titleId} className={styles.dialogTitle}>
        {title}
      </h2>
      <p id={descriptionId} className={styles.dialogText}>
        {description}
      </p>
      <FormAlert message={errorMessage} />
      <div className={styles.dialogActions}>
        <Button variant="secondary" onClick={onCancel} disabled={isPending}>
          Скасувати
        </Button>
        <Button variant="danger" onClick={onConfirm} isLoading={isPending}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
