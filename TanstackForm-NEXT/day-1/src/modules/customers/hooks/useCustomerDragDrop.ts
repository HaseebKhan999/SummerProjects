import { useState, useMemo } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { useDragAndDrop } from '@/components/data-table/useDragAndDrop';

const getUserKey = () =>
  typeof window !== 'undefined'
    ? localStorage.getItem('userId') ?? 'guest'
    : 'guest';

interface RecordWithId {
  id: number;
}

/**
 * Generic drag-and-drop ordering for table rows + columns, with state
 * persisted to localStorage. `storageKeyPrefix` namespaces the keys so
 * multiple tables (e.g. "customers" vs "progress") don't collide.
 */
export const useCustomerDragDrop = <T extends RecordWithId>(
  records: T[],
  columns: ColumnDef<T>[],
  storageKeyPrefix: string
) => {
  const columnOrderKey = () => `crm_column_order_${storageKeyPrefix}_${getUserKey()}`;
  const rowOrderKey    = () => `crm_row_order_${storageKeyPrefix}_${getUserKey()}`;

  const getDefaultColumnOrder = (): string[] =>
    columns.map((col) => col.id ?? String(col.header));

  const loadColumnOrder = (): string[] => {
    try {
      const saved = localStorage.getItem(columnOrderKey());
      if (saved) {
        const parsed: string[] = JSON.parse(saved);
        const defaultOrder     = getDefaultColumnOrder();
        // If saved order is missing new columns, reset to default
        const hasAllColumns    = defaultOrder.every((id) => parsed.includes(id));
        if (!hasAllColumns) return defaultOrder;
        return parsed;
      }
      return getDefaultColumnOrder();
    } catch {
      return getDefaultColumnOrder();
    }
  };

  const syncRowOrder = (saved: string[], records: T[]): string[] => {
    const validIds = new Set(records.map((r) => String(r.id)));
    const filtered = saved.filter((id) => validIds.has(id));
    const newIds   = records
      .filter((r) => !saved.includes(String(r.id)))
      .map((r) => String(r.id));
    return [...filtered, ...newIds];
  };

  const loadRowOrder = (records: T[]): string[] => {
    try {
      const saved = localStorage.getItem(rowOrderKey());
      if (saved) return syncRowOrder(JSON.parse(saved), records);
      return records.map((r) => String(r.id));
    } catch {
      return records.map((r) => String(r.id));
    }
  };

  const [columnOrder, setColumnOrder] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadColumnOrder() : getDefaultColumnOrder()
  );
  const [rowOrder, setRowOrder] = useState<string[]>(() => loadRowOrder(records));

  const handleColumnOrderChange = (updater: string[] | ((old: string[]) => string[])) => {
    const newOrder = typeof updater === 'function' ? updater(columnOrder) : updater;
    setColumnOrder(newOrder);
    try {
      localStorage.setItem(columnOrderKey(), JSON.stringify(newOrder));
    } catch { /* storage unavailable */ }
  };

  const handleRowOrderChange = (order: string[]) => {
    setRowOrder(order);
    try {
      localStorage.setItem(rowOrderKey(), JSON.stringify(order));
    } catch { /* storage unavailable */ }
  };

  const dragDrop = useDragAndDrop({
    columnOrder,
    rowOrder,
    onColumnOrderChange: handleColumnOrderChange,
    onRowOrderChange:    handleRowOrderChange,
  });

  const syncedRowOrder = useMemo(
    () => syncRowOrder(rowOrder, records),
    [rowOrder, records]
  );

  const orderedRecords = useMemo(
    () => [...records].sort((a, b) => {
      const aIndex = syncedRowOrder.indexOf(String(a.id));
      const bIndex = syncedRowOrder.indexOf(String(b.id));
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    }),
    [syncedRowOrder, records]
  );

  return {
    columnOrder,
    rowOrder:            syncedRowOrder,
    orderedRecords,
    handleColumnOrderChange,
    ...dragDrop,
  };
};