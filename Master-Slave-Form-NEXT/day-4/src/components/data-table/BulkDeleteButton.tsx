'use client';

import { TrashIcon } from '@/assets/icons';

interface BulkDeleteButtonProps {
  selectedCount: number;
  onDelete:      () => void;
}

const BulkDeleteButton = ({ selectedCount, onDelete }: BulkDeleteButtonProps) => {
  if (selectedCount === 0) return null;

  return (
    <div className="cs-bulk-bar">
      <span className="cs-bulk-count">
        {selectedCount} record{selectedCount > 1 ? 's' : ''} selected
      </span>
      <button className="cs-bulk-delete-btn" onClick={onDelete}>
        <TrashIcon />
        Delete Selected
      </button>
    </div>
  );
};

export default BulkDeleteButton;