import styles from "./States.module.css";

interface FormAlertProps {
  message: string | undefined;
}

export function FormAlert({ message }: FormAlertProps) {
  if (!message) {
    return null;
  }
  return (
    <p className={styles.alert} role="alert">
      {message}
    </p>
  );
}
