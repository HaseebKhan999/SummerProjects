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

import { DocumentDetailsRecord }       from '@/types';
import { documentColumns }             from '../../constants/documentColumns';
import { useCustomerTable }            from '../../hooks/useCustomerTable';
import { useCustomerDragDrop }         from '../../hooks/useCustomerDragDrop';
import { useCustomerColumnVisibility } from '../../hooks/useCustomerColumnVisibility';
import DocumentsTableHeader            from './DocumentsTableHeader';
import DraggableRow                    from '@/components/data-table/DraggableRow';
import TableCell                       from '@/components/data-table/TableCell';
import TableFooter                     from '@/components/data-table/TableFooter';
import ColumnVisibilityToggle          from '@/components/data-table/ColumnVisibilityToggle';
import { DEFAULT_PAGE_SIZE }           from '@/config';

interface DocumentsTableProps {
  records:   DocumentDetailsRecord[];
  isLoading: boolean;
}

const DocumentsTable = ({ records, isLoading }: DocumentsTableProps) => {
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
  } = useCustomerDragDrop(records, documentColumns, 'documents');

  const {
    columnVisibility,
    handleVisibilityChange,
    toggleColumn,
    showAll,
    hideAll,
    isLastVisible,
  } = useCustomerColumnVisibility(documentColumns, 'documents');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const table = useReactTable({
    data:    orderedRecords,
    columns: documentColumns,
    state:   {
      sorting,
      columnFilters,
      columnOrder,
      columnVisibility,
    },
    getRowId:                 (row) => `${row.id}-${row.slot}`,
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

      <div className="ct-heading-row">
        <h2 className="ct-heading">Document Records ({records.length})</h2>
        <div className="ct-heading-actions">
          <ColumnVisibilityToggle
            columns={documentColumns as ColumnDef<unknown>[]}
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
              <DocumentsTableHeader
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
                      colSpan={documentColumns.length + 1}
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
                        <TableCell<DocumentDetailsRecord> key={cell.id} cell={cell} />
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

export default DocumentsTable;