import type { ExpenseCategory, SplitMode } from "@tripmates/shared";

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  food: "Їжа",
  transport: "Транспорт",
  lodging: "Житло",
  tickets: "Квитки",
  shopping: "Покупки",
  other: "Інше",
};

export const SPLIT_MODE_LABELS: Record<SplitMode, string> = {
  equal: "Порівну між обраними",
  exact: "Точними сумами",
};
