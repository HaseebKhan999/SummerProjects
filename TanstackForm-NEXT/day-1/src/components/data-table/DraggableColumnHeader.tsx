'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS }         from '@dnd-kit/utilities';
import { Header, flexRender, RowData } from '@tanstack/react-table';

interface DraggableColumnHeaderProps<TData extends RowData> {
  header: Header<TData, unknown>;
}

const DraggableColumnHeader = <TData extends RowData>({
  header,
}: DraggableColumnHeaderProps<TData>) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id:   header.id,
    data: { type: 'column' },
  });

  const style = {
    transform:  CSS.Translate.toString(transform),
    transition,
    opacity:    isDragging ? 0.5 : 1,
    cursor:     isDragging ? 'grabbing' : 'grab',
    zIndex:     isDragging ? 10 : 'auto',
  };

  const isSorted = header.column.getIsSorted();

  return (
    <th
      ref={setNodeRef}
      style={style}
      className={`ct-th ct-th--draggable ${header.column.getCanSort() ? 'ct-th--sortable' : ''}`}
      onClick={header.column.getToggleSortingHandler()}
      {...attributes}
      {...listeners}
    >
      <div className="ct-th-content">
        {flexRender(header.column.columnDef.header, header.getContext())}
        <span className="ct-sort-icon">
          {isSorted === 'asc'  ? '↑' :
           isSorted === 'desc' ? '↓' : '↕'}
        </span>
        <span className="ct-drag-handle" aria-hidden="true">⠿</span>
      </div>
    </th>
  );
};

export default DraggableColumnHeader;