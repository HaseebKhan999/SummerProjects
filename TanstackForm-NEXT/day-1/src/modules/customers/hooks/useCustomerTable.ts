import { useState } from 'react';
import { SortingState, ColumnFiltersState } from '@tanstack/react-table';

export const useCustomerTable = () => {
  const [sorting,       setSorting]       = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const handlePageSizeChange = (
    size: number,
    setPageSize: (size: number) => void,
    resetPage: () => void
  ) => {
    setPageSize(size);
    resetPage();
  };

  return {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    handlePageSizeChange,
  };
};