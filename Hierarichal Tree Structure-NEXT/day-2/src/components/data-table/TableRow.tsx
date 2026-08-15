import type { Row } from '@tanstack/react-table';
import { TableCell } from './TableCell';

interface TableRowProps<TData> {
  row: Row<TData>;
}

export function TableRow<TData>({ row }: TableRowProps<TData>) {
  return (
    <tr className="dt-row">
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id} cell={cell} />
      ))}
    </tr>
  );
}