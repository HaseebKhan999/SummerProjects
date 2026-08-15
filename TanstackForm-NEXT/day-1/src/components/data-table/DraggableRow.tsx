'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS }         from '@dnd-kit/utilities';
import { Row, RowData } from '@tanstack/react-table';

interface DraggableRowProps<TData extends RowData> {
  row:        Row<TData>;
  isSelected: boolean;
  children:   React.ReactNode;
}

const DraggableRow = <TData extends RowData>({
  row,
  isSelected,
  children,
}: DraggableRowProps<TData>) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id:   String(row.id),
    data: { type: 'row' },
  });

  const style = {
    transform:  CSS.Transform.toString(transform),
    transition,
    opacity:    isDragging ? 0.5 : 1,
    zIndex:     isDragging ? 10 : 'auto' as const,
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={`ct-row ${isSelected ? 'ct-row--selected' : ''} ${isDragging ? 'ct-row--dragging' : ''}`}
    >
      {/* Drag handle */}
      <td className="ct-td ct-drag-cell" {...attributes} {...listeners}>
        <span className="ct-row-drag-handle" aria-label="Drag to reorder">⠿</span>
      </td>
      {children}
    </tr>
  );
};

export default DraggableRow;