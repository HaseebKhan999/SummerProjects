'use client';

import { Column, RowData } from '@tanstack/react-table';

interface ColumnTextFilterProps<TData extends RowData> {
  column: Column<TData, unknown>;
}

const ColumnTextFilter = <TData extends RowData>({
  column,
}: ColumnTextFilterProps<TData>) => {
  const value = (column.getFilterValue() as string) ?? '';

  return (
    <div className="cf-text-wrapper">
      <input
        type="text"
        value={value}
        onChange={(e) => column.setFilterValue(e.target.value)}
        placeholder={`Filter...`}
        className="cf-text-input"
        autoComplete="off"
      />
      {value && (
        <button
          className="cf-clear"
          onClick={() => column.setFilterValue('')}
          aria-label="Clear filter"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ColumnTextFilter;