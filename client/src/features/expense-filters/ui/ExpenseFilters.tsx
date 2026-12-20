import { EXPENSE_CATEGORY_LABELS } from "@/entities/expense";
import { toMemberOptions } from "@/entities/member";
import { FormRow, SelectField, toSelectOptions } from "@/shared/ui";

import type { ExpenseCategory, ExpenseListQuery, Member } from "@tripmates/shared";

interface ExpenseFiltersProps {
  query: ExpenseListQuery;
  members: readonly Member[];
  onChange: (query: ExpenseListQuery) => void;
}

export function ExpenseFilters({ query, members, onChange }: ExpenseFiltersProps) {
  return (
    <div role="search" aria-label="Фільтри витрат">
      <FormRow columns={2}>
        <SelectField
          label="Категорія"
          placeholder="Усі категорії"
          options={toSelectOptions(EXPENSE_CATEGORY_LABELS)}
          value={query.category ?? ""}
          onChange={(event) => {
            const category = event.target.value as ExpenseCategory | "";
            onChange({ ...query, category: category === "" ? undefined : category });
          }}
        />
        <SelectField
          label="Хто платив"
          placeholder="Усі учасники"
          options={toMemberOptions(members)}
          value={query.paidById ?? ""}
          onChange={(event) => { onChange({ ...query, paidById: event.target.value || undefined }); }}
        />
      </FormRow>
    </div>
  );
}
