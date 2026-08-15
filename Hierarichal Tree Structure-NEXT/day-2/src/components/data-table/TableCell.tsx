import { flexRender, type Cell } from '@tanstack/react-table';

interface TableCellProps<TData> {
  cell: Cell<TData, unknown>;
}

export function TableCell<TData>({ cell }: TableCellProps<TData>) {
  return (
    <td className="dt-cell">
      {flexRender(cell.column.columnDef.cell, cell.getContext())}
    </td>
  );
}