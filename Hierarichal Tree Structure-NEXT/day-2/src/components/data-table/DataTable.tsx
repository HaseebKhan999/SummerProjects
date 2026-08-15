'use client';

import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getExpandedRowModel,
  type ColumnDef,
  type ExpandedState,
  type VisibilityState,
} from '@tanstack/react-table';
import { TableHeader } from './TableHeader';
import { TableRow } from './TableRow';
import { CollapseColumnsButton } from './CollapseColumnsButton';

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  getSubRows?: (row: TData) => TData[] | undefined;
  getRowId?: (row: TData) => string;
  collapsibleColumnIds?: string[];
}

export function DataTable<TData>({
  data,
  columns,
  getSubRows,
  getRowId,
  collapsibleColumnIds,
}: DataTableProps<TData>) {
  const [expanded, setExpanded] = useState<ExpandedState>(true);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const table = useReactTable({
    data,
    columns,
    state: { expanded, columnVisibility },
    onExpandedChange: setExpanded,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows,
    getRowId,
  });

  return (
    <div className="dt-wrapper">
      {collapsibleColumnIds && collapsibleColumnIds.length > 0 && (
        <div className="dt-toolbar">
          <CollapseColumnsButton table={table} columnIds={collapsibleColumnIds} />
        </div>
      )}
      <table className="dt-table">
        <colgroup>
          {table.getVisibleLeafColumns().map((column) => (
            <col key={column.id} style={{ width: `${column.columnDef.size}%` }} />
          ))}
        </colgroup>
        <TableHeader table={table} />
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} row={row} />
          ))}
        </tbody>
      </table>
    </div>
  );
}