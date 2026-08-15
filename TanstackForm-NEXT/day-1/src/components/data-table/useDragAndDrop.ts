import {
  DragEndEvent,
  DragStartEvent,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useState } from 'react';
import { UseDragAndDropProps } from '@/types';

export const useDragAndDrop = ({
  columnOrder,
  rowOrder,
  onColumnOrderChange,
  onRowOrderChange,
}: UseDragAndDropProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [dragType, setDragType] = useState<'column' | 'row' | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveId(String(active.id));
    setDragType(active.data.current?.type ?? null);
  };

  const handleDragOver = () => {};

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const type = active.data.current?.type;

      if (type === 'column') {
        const oldIndex = columnOrder.indexOf(String(active.id));
        const newIndex = columnOrder.indexOf(String(over.id));
        if (oldIndex !== -1 && newIndex !== -1) {
          onColumnOrderChange(arrayMove(columnOrder, oldIndex, newIndex));
        }
      }

      if (type === 'row') {
        const oldIndex = rowOrder.indexOf(String(active.id));
        const newIndex = rowOrder.indexOf(String(over.id));
        if (oldIndex !== -1 && newIndex !== -1) {
          onRowOrderChange(arrayMove(rowOrder, oldIndex, newIndex));
        }
      }
    }

    setActiveId(null);
    setDragType(null);
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setDragType(null);
  };

  return {
    activeId,
    dragType,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  };
};