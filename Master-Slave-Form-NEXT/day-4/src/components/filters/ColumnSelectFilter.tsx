'use client';

import { Column, RowData } from '@tanstack/react-table';
import { DropdownOption } from '@/types';

interface ColumnSelectFilterProps<TData extends RowData> {
  column:  Column<TData, unknown>;
  options: DropdownOption[];
}

const ColumnSelectFilter = <TData extends RowData>({
  column,
  options,
}: ColumnSelectFilterProps<TData>) => {
  const value = (column.getFilterValue() as string) ?? '';

  return (
    <div className="cf-select-wrapper">
      <select
        value={value}
        onChange={(e) => column.setFilterValue(e.target.value || undefined)}
        className="cf-select"
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ColumnSelectFilter;