'use client';

import { TableRowProps } from '@/types';
import TableCell         from './TableCell';
import ActionButtons     from './ActionButtons';
import SelectionCheckbox from './SelectionCheckbox';

const TableRow = ({
  row,
  onView,
  onEdit,
  onDelete,
  isSelected,
  onToggle,
}: TableRowProps) => {
  return (
    <>
      <td className="ct-td ct-td--checkbox">
        <SelectionCheckbox
          checked={isSelected}
          onChange={onToggle}
          ariaLabel={`Select row ${row.original.id}`}
        />
      </td>
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id} cell={cell} />
      ))}
      <ActionButtons
        record={row.original}
        onView={onView}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </>
  );
};

export default TableRow;