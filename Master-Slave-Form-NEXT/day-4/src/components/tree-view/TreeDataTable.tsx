'use client';

import {
  useReactTable,
  getCoreRowModel,
  getExpandedRowModel,
  flexRender,
  type ColumnDef,
} from '@tanstack/react-table';
import TableHeader from '../data-table/TableHeader';
import { CollapseColumnsButton } from '../data-table/CollapseColumnsButton';

interface TreeDataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  getSubRows: (row: TData) => TData[] | undefined;
  getRowId: (row: TData) => string;
  collapsibleColumnIds?: string[];
}

export function TreeDataTable<TData>({
  data,
  columns,
  getSubRows,
  getRowId,
  collapsibleColumnIds = [],
}: TreeDataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getSubRows,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    initialState: { expanded: true },
  });

  const columnCount = columns.length;

  return (
    <div className="tree-data-table-wrapper">
      {collapsibleColumnIds.length > 0 && (
        <div className="tree-data-table-toolbar">
          <CollapseColumnsButton table={table} columnIds={collapsibleColumnIds} />
        </div>
      )}

      <div className="tree-data-table-scroll">
        {/* table-layout: fixed locks column widths to the <colgroup> below,
            so they no longer get recalculated (and visibly shift) based on
            whichever rows happen to be expanded/visible at any moment. */}
        <table className="tree-data-table" style={{ tableLayout: 'fixed', width: '100%' }}>
          <colgroup>
            {columns.map((col, index) => {
              // Last column (conventionally "Title", the indented tree
              // column) gets the remaining space; earlier columns split a
              // smaller fixed share evenly. Adjust the 60% split below if
              // your tables need a different balance.
              const isLast = index === columnCount - 1;
              const otherColumnsShare = 40;
              const width = isLast
                ? `${100 - otherColumnsShare}%`
                : `${otherColumnsShare / Math.max(columnCount - 1, 1)}%`;
              return <col key={col.id ?? index} style={{ width }} />;
            })}
          </colgroup>

          <TableHeader
            headerGroups={table.getHeaderGroups()}
            showDragHandle={false}
            showActionsColumn={false}
          />
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="tree-data-table__row">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="tree-data-table__cell">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}