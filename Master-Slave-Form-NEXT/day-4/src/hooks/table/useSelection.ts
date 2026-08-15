import { useState, useCallback } from 'react';
import { TableId } from '@/types';

interface RecordWithId {
  id: TableId;
}

export const useSelection = <T extends RecordWithId>() => {
  const [selectedIds, setSelectedIds] = useState<Set<TableId>>(new Set());

  const isSelected = (id: TableId) => selectedIds.has(id);

  const toggleOne = useCallback((id: TableId) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback((records: T[]) => {
    setSelectedIds((prev) => {
      const allSelected = records.every((r) => prev.has(r.id));
      if (allSelected) return new Set();
      return new Set(records.map((r) => r.id));
    });
  }, []);

  const clearSelection = useCallback(() => setSelectedIds(new Set()), []);

  const isAllSelected = (records: T[]) =>
    records.length > 0 && records.every((r) => selectedIds.has(r.id));

  const isIndeterminate = (records: T[]) =>
    records.some((r) => selectedIds.has(r.id)) && !isAllSelected(records);

  return {
    selectedIds,
    isSelected,
    toggleOne,
    toggleAll,
    clearSelection,
    isAllSelected,
    isIndeterminate,
    selectedCount: selectedIds.size,
  };
};