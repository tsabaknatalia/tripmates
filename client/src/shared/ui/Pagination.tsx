import { Button } from "./Button";
import styles from "./Layout.module.css";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }
  return (
    <nav className={styles.pagination} aria-label="Сторінки списку">
      <Button variant="secondary" size="small" disabled={page <= 1} onClick={() => { onPageChange(page - 1); }}>
        Назад
      </Button>
      <span aria-current="page">
        Сторінка {page} з {totalPages}
      </span>
      <Button variant="secondary" size="small" disabled={page >= totalPages} onClick={() => { onPageChange(page + 1); }}>
        Далі
      </Button>
    </nav>
  );
}
