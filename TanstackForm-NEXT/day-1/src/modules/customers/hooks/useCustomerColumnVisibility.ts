import { useState } from 'react';
import { ColumnDef, VisibilityState } from '@tanstack/react-table';

const getUserKey = () =>
  typeof window !== 'undefined'
    ? localStorage.getItem('userId') ?? 'guest'
    : 'guest';

/**
 * Generic column visibility state, persisted to localStorage.
 * `storageKeyPrefix` namespaces the key so multiple tables (e.g.
 * "customers" vs "progress") don't collide on the same saved state.
 */
export const useCustomerColumnVisibility = <T,>(
  columns: ColumnDef<T>[],
  storageKeyPrefix: string
) => {
  const visibilityKey = () => `crm_column_visibility_${storageKeyPrefix}_${getUserKey()}`;

  // All columns visible by default
  const getDefaultVisibility = (): VisibilityState =>
    Object.fromEntries(columns.map((col) => [col.id as string, true]));

  const loadVisibility = (): VisibilityState => {
    try {
      const saved = localStorage.getItem(visibilityKey());
      if (saved) return JSON.parse(saved);
      return getDefaultVisibility();
    } catch {
      return getDefaultVisibility();
    }
  };

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    () => typeof window !== 'undefined' ? loadVisibility() : getDefaultVisibility()
  );

  const handleVisibilityChange = (
    updater: VisibilityState | ((old: VisibilityState) => VisibilityState)
  ) => {
    const newVisibility = typeof updater === 'function'
      ? updater(columnVisibility)
      : updater;

    setColumnVisibility(newVisibility);
    try {
      localStorage.setItem(visibilityKey(), JSON.stringify(newVisibility));
    } catch { /* storage unavailable */ }
  };

  const toggleColumn = (columnId: string) => {
    handleVisibilityChange((old) => ({
      ...old,
      [columnId]: !old[columnId],
    }));
  };

  const showAll = () => handleVisibilityChange(getDefaultVisibility());

  const hideAll = () =>
    handleVisibilityChange(
      Object.fromEntries(columns.map((col) => [col.id as string, false]))
    );

  // Ensure at least one column is always visible
  const isLastVisible = (columnId: string): boolean => {
    const visibleCount = Object.values(columnVisibility).filter(Boolean).length;
    return visibleCount === 1 && columnVisibility[columnId] === true;
  };

  return {
    columnVisibility,
    handleVisibilityChange,
    toggleColumn,
    showAll,
    hideAll,
    isLastVisible,
  };
};