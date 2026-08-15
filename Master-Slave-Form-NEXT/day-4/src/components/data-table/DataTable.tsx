'use client';

import { useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  ColumnDef,
} from '@tanstack/react-table';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';

import { TableId }                from '@/types';
import { useDataTable }           from '@/hooks/table/useDataTable';
import { useSelection }           from '@/hooks/table/useSelection';
import { useTableDragDrop }       from '@/hooks/table/useTableDragDrop';
import { useColumnVisibility }    from '@/hooks/table/useColumnVisibility';
import DataTableHeader            from './DataTableHeader';
import DraggableRow               from './DraggableRow';
import TableRow                   from './TableRow';
import TableFooter                from './TableFooter';
import BulkDeleteButton           from './BulkDeleteButton';
import ColumnVisibilityToggle     from './ColumnVisibilityToggle';
import { DEFAULT_PAGE_SIZE }      from '@/config';

interface DataTableProps<T extends { id: TableId }> {
  data:             T[];
  columns:          ColumnDef<T, any>[];
  storageKeyPrefix: string;
  heading?:         string;
  onView?:          (record: T) => void;
  onEdit?:          (record: T) => void;
  onDelete?:        (id: T['id']) => void;
  defaultPageSize?: number;
}

export function DataTable<T extends { id: TableId }>({
  data,
  columns,
  storageKeyPrefix,
  heading,
  onView,
  onEdit,
  onDelete,
  defaultPageSize = DEFAULT_PAGE_SIZE,
}: DataTableProps<T>) {
  const hasActions = !!(onView || onEdit || onDelete);

  const {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    handlePageSizeChange,
  } = useDataTable();

  const {
    selectedIds,
    isSelected,
    toggleOne,
    toggleAll,
    clearSelection,
    isAllSelected,
    isIndeterminate,
    selectedCount,
  } = useSelection<T>();

  const {
    columnOrder,
    rowOrder,
    orderedRecords,
    handleColumnOrderChange,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  } = useTableDragDrop(data, columns, storageKeyPrefix);

  const {
    columnVisibility,
    handleVisibilityChange,
    toggleColumn,
    showAll,
    hideAll,
    isLastVisible,
  } = useColumnVisibility(columns, storageKeyPrefix);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  // TEMP SAFETY NET (Haseeb): while dev is on OneDrive, HMR/chunk-load
  // errors can interrupt an in-progress drag before dnd-kit's own
  // onDragEnd/onDragCancel fires, leaving the cursor stuck and the page
  // unresponsive. This forces a cursor reset on any pointerup as a
  // fallback. Remove once the project is confirmed working from C:\dev\.
  useEffect(() => {
    const handlePointerUp = () => {
      document.body.style.cursor = '';
    };
    window.addEventListener('pointerup', handlePointerUp);
    return () => window.removeEventListener('pointerup', handlePointerUp);
  }, []);

  const table = useReactTable({
    data:    orderedRecords,
    columns,
    state:   {
      sorting,
      columnFilters,
      columnOrder,
      columnVisibility,
    },
    getRowId:                 (row) => String(row.id),
    onSortingChange:          setSorting,
    onColumnFiltersChange:    setColumnFilters,
    onColumnOrderChange:      handleColumnOrderChange,
    onColumnVisibilityChange: handleVisibilityChange,
    getCoreRowModel:          getCoreRowModel(),
    getSortedRowModel:        getSortedRowModel(),
    getFilteredRowModel:      getFilteredRowModel(),
    getPaginationRowModel:    getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: defaultPageSize },
    },
  });

  const handleBulkDelete = () => {
    if (!onDelete) return;
    selectedIds.forEach((id) => onDelete(id));
    clearSelection();
  };

  if (data.length === 0) return null;

  return (
    <div className="ct-wrapper">

      <div className="ct-heading-row">
        {heading && <h2 className="ct-heading">{heading} ({data.length})</h2>}
        <div className="ct-heading-actions">
          <ColumnVisibilityToggle
            columns={columns as ColumnDef<unknown>[]}
            columnVisibility={columnVisibility}
            onToggleColumn={toggleColumn}
            onShowAll={showAll}
            onHideAll={hideAll}
            isLastVisible={isLastVisible}
          />
          {onDelete && (
            <BulkDeleteButton
              selectedCount={selectedCount}
              onDelete={handleBulkDelete}
            />
          )}
        </div>
      </div>

      <div className="ct-table-container">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <table className="ct-table">

            <SortableContext
              items={columnOrder}
              strategy={horizontalListSortingStrategy}
            >
              <DataTableHeader
                headerGroups={table.getHeaderGroups()}
                allRecords={data}
                isAllSelected={isAllSelected}
                isIndeterminate={isIndeterminate}
                onToggleAll={toggleAll}
                showActionsColumn={hasActions}
              />
            </SortableContext>

            <SortableContext
              items={rowOrder}
              strategy={verticalListSortingStrategy}
            >
              <tbody className="ct-tbody">
                {table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td
                      className="ct-td ct-no-results"
                      colSpan={columns.length + 3}
                    >
                      No records match your search.
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <DraggableRow
                      key={row.id}
                      row={row}
                      isSelected={isSelected(row.original.id)}
                    >
                      <TableRow
                        row={row}
                        onView={onView}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        isSelected={isSelected(row.original.id)}
                        onToggle={() => toggleOne(row.original.id)}
                      />
                    </DraggableRow>
                  ))
                )}
              </tbody>
            </SortableContext>

            <TableFooter
              pageIndex={table.getState().pagination.pageIndex}
              pageCount={table.getPageCount()}
              pageSize={table.getState().pagination.pageSize}
              totalRows={table.getFilteredRowModel().rows.length}
              canPrevPage={table.getCanPreviousPage()}
              canNextPage={table.getCanNextPage()}
              onFirstPage={() => table.setPageIndex(0)}
              onPrevPage={() => table.previousPage()}
              onNextPage={() => table.nextPage()}
              onLastPage={() => table.setPageIndex(table.getPageCount() - 1)}
              onPageSizeChange={(size) =>
                handlePageSizeChange(
                  size,
                  (s) => table.setPageSize(s),
                  () => table.setPageIndex(0)
                )
              }
            />

          </table>
        </DndContext>
      </div>
    </div>
  );
}