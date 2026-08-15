'use client';

import { useState, useRef, useEffect }  from 'react';
import { VisibilityState, ColumnDef }   from '@tanstack/react-table';
import { ColumnsIcon }                  from '@/assets/icons';

interface ColumnVisibilityToggleProps {
  columns:          ColumnDef<unknown>[];
  columnVisibility: VisibilityState;
  onToggleColumn:   (columnId: string) => void;
  onShowAll:        () => void;
  onHideAll:        () => void;
  isLastVisible:    (columnId: string) => boolean;
}

const ColumnVisibilityToggle = ({
  columns,
  columnVisibility,
  onToggleColumn,
  onShowAll,
  onHideAll,
  isLastVisible,
}: ColumnVisibilityToggleProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef          = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const visibleCount = Object.values(columnVisibility).filter(Boolean).length;
  const totalCount   = columns.length;

  return (
    <div className="cvt-wrapper" ref={wrapperRef}>

      <button
        className="cvt-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle column visibility"
      >
        <ColumnsIcon />
        Columns
        <span className="cvt-count">{visibleCount}/{totalCount}</span>
      </button>

      {isOpen && (
        <div className="cvt-dropdown">
          <div className="cvt-dropdown-header">
            <span className="cvt-dropdown-title">Toggle Columns</span>
            <div className="cvt-dropdown-actions">
              <button className="cvt-action-btn" onClick={onShowAll}>All</button>
              <button className="cvt-action-btn" onClick={onHideAll}>None</button>
            </div>
          </div>

          <div className="cvt-divider" />

          <ul className="cvt-list">
            {columns.map((col) => {
              const id        = col.id!;
              const isVisible = columnVisibility[id] !== false;
              const isLast    = isLastVisible(id);

              return (
                <li key={id} className="cvt-item">
                  <label className={`cvt-label ${isLast ? 'cvt-label--disabled' : ''}`}>
                    <input
                      type="checkbox"
                      className="cvt-checkbox"
                      checked={isVisible}
                      disabled={isLast}
                      onChange={() => onToggleColumn(id)}
                    />
                    <span className="cvt-col-name">
                      {typeof col.header === 'string' ? col.header : id}
                    </span>
                    {isLast && <span className="cvt-last-hint">min 1</span>}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ColumnVisibilityToggle;