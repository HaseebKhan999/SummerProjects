'use client';

import { flexRender, Cell, RowData } from '@tanstack/react-table';

interface TableCellProps<TData extends RowData> {
  cell: Cell<TData, unknown>;
}

const TableCell = <TData extends RowData>({ cell }: TableCellProps<TData>) => {
  return (
    <td className="ct-td">
      {flexRender(cell.column.columnDef.cell, cell.getContext())}
    </td>
  );
};

export default TableCell;