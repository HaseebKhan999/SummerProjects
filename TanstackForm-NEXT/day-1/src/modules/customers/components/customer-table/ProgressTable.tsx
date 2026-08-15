'use client';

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

import { ProgressDetailsRecord }       from '@/types';
import { progressColumns }             from '../../constants/Progresscolumns';
import { useCustomerTable }            from '../../hooks/useCustomerTable';
import { useCustomerDragDrop }         from '../../hooks/useCustomerDragDrop';
import { useCustomerColumnVisibility } from '../../hooks/useCustomerColumnVisibility';
import EndDateTableHeader              from './ProgressTableHeader';
import DraggableRow                    from '@/components/data-table/DraggableRow';
import TableCell                       from '@/components/data-table/TableCell';
import TableFooter                     from '@/components/data-table/TableFooter';
import ColumnVisibilityToggle          from '@/components/data-table/ColumnVisibilityToggle';
import { DEFAULT_PAGE_SIZE }           from '@/config';

interface EndDateTableProps {
  records:   ProgressDetailsRecord[];
  isLoading: boolean;
}

const EndDateTable = ({ records, isLoading }: EndDateTableProps) => {
  const {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    handlePageSizeChange,
  } = useCustomerTable();

  const {
    columnOrder,
    rowOrder,
    orderedRecords,
    handleColumnOrderChange,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  } = useCustomerDragDrop(records, progressColumns, 'progress');

  const {
    columnVisibility,
    handleVisibilityChange,
    toggleColumn,
    showAll,
    hideAll,
    isLastVisible,
  } = useCustomerColumnVisibility(progressColumns, 'progress');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const table = useReactTable({
    data:    orderedRecords,
    columns: progressColumns,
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
      pagination: { pageSize: DEFAULT_PAGE_SIZE },
    },
  });

  if (isLoading) return (
    <div className="ct-wrapper">
      <p className="ct-loading">Loading records...</p>
    </div>
  );

  if (records.length === 0) return null;

  return (
    <div className="ct-wrapper">

      {/* Table heading row */}
      <div className="ct-heading-row">
        <h2 className="ct-heading">Progress Details ({records.length})</h2>
        <div className="ct-heading-actions">
          <ColumnVisibilityToggle
            columns={progressColumns as ColumnDef<unknown>[]}
            columnVisibility={columnVisibility}
            onToggleColumn={toggleColumn}
            onShowAll={showAll}
            onHideAll={hideAll}
            isLastVisible={isLastVisible}
          />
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
              <EndDateTableHeader
                headerGroups={table.getHeaderGroups()}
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
                      colSpan={progressColumns.length + 1}
                    >
                      No records match your search.
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <DraggableRow
                      key={row.id}
                      row={row}
                      isSelected={false}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell<ProgressDetailsRecord> key={cell.id} cell={cell} />
                      ))}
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
};

export default EndDateTable;