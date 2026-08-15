'use client';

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
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14H6L5 6"/>
          <path d="M10 11v6M14 11v6"/>
          <path d="M9 6V4h6v2"/>
        </svg>
        Delete Selected
      </button>
    </div>
  );
};

export default BulkDeleteButton;