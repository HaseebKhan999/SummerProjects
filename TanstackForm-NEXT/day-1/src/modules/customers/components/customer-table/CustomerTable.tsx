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

import { CustomerDetailsRecord }       from '@/types';
import { customerColumns }             from '../../constants/customerColumns';
import { useCustomerTable }            from '../../hooks/useCustomerTable';
import { useCustomerSelection }        from '../../hooks/useCustomerSelection';
import { useCustomerDragDrop }         from '../../hooks/useCustomerDragDrop';
import { useCustomerColumnVisibility } from '../../hooks/useCustomerColumnVisibility';
import CustomerTableHeader             from './CustomerTableHeader';
import DraggableRow                    from '@/components/data-table/DraggableRow';
import TableRow                        from '@/components/data-table/TableRow';
import TableFooter                     from '@/components/data-table/TableFooter';
import BulkDeleteButton                from '@/components/data-table/BulkDeleteButton';
import ColumnVisibilityToggle          from '@/components/data-table/ColumnVisibilityToggle';
import { DEFAULT_PAGE_SIZE }           from '@/config';

interface CustomerTableProps {
  records:   CustomerDetailsRecord[];
  isLoading: boolean;
  onView:    (record: CustomerDetailsRecord) => void;
  onEdit:    (record: CustomerDetailsRecord) => void;
  onDelete:  (id: number) => void;
}

const CustomerTable = ({
  records,
  isLoading,
  onView,
  onEdit,
  onDelete,
}: CustomerTableProps) => {
  const {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    handlePageSizeChange,
  } = useCustomerTable();

  const {
    selectedIds,
    isSelected,
    toggleOne,
    toggleAll,
    clearSelection,
    isAllSelected,
    isIndeterminate,
    selectedCount,
  } = useCustomerSelection<CustomerDetailsRecord>();

  const {
    columnOrder,
    rowOrder,
    orderedRecords,
    handleColumnOrderChange,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  } = useCustomerDragDrop(records, customerColumns, 'customers');

  const {
    columnVisibility,
    handleVisibilityChange,
    toggleColumn,
    showAll,
    hideAll,
    isLastVisible,
  } = useCustomerColumnVisibility(customerColumns, 'customers');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const table = useReactTable({
    data:    orderedRecords,
    columns: customerColumns,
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

  const handleBulkDelete = () => {
    selectedIds.forEach((id) => onDelete(id));
    clearSelection();
  };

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
        <h2 className="ct-heading">Records ({records.length})</h2>
        <div className="ct-heading-actions">
          <ColumnVisibilityToggle
            columns={customerColumns as ColumnDef<unknown>[]}
            columnVisibility={columnVisibility}
            onToggleColumn={toggleColumn}
            onShowAll={showAll}
            onHideAll={hideAll}
            isLastVisible={isLastVisible}
          />
          <BulkDeleteButton
            selectedCount={selectedCount}
            onDelete={handleBulkDelete}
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
              <CustomerTableHeader
                headerGroups={table.getHeaderGroups()}
                allRecords={records}
                isAllSelected={isAllSelected}
                isIndeterminate={isIndeterminate}
                onToggleAll={toggleAll}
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
                      colSpan={customerColumns.length + 3}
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
};

export default CustomerTable;