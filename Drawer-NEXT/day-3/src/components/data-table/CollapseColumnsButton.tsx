'use client';

import { ColumnsIcon } from '@/assets/icons';
import type { Table as ReactTable } from '@tanstack/react-table';

interface CollapseColumnsButtonProps<TData> {
  table: ReactTable<TData>;
  columnIds: string[];
}

/**
 * Toggles a given set of columns' visibility on/off. "Collapsed" = those
 * columns are hidden. Generic — works for any TanStack table, not just work items.
 */
export function CollapseColumnsButton<TData>({
  table,
  columnIds,
}: CollapseColumnsButtonProps<TData>) {
  const isCollapsed = columnIds.every(
    (id) => table.getColumn(id)?.getIsVisible() === false
  );

  const handleToggle = () => {
    const makeVisible = isCollapsed; // currently collapsed → expand back
    columnIds.forEach((id) => {
      table.getColumn(id)?.toggleVisibility(makeVisible);
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isCollapsed ? 'Expand columns' : 'Collapse columns'}
      aria-pressed={isCollapsed}
      className="collapse-columns-button"
    >
      <ColumnsIcon className="collapse-columns-icon" />
    </button>
  );
}