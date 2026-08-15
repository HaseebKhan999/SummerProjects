'use client';

import {TableFilterProps} from '@/types';

const TableFilter = ({
  globalFilter,
  onFilterChange,
  placeholder = 'Search records...',
}: TableFilterProps) => {
  return (
    <div className="tf-wrapper">
      <div className="tf-box">
        <span className="tf-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="#AC9E9E" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </span>
        <input
          type="text"
          value={globalFilter}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder={placeholder}
          className="tf-input"
          autoComplete="off"
        />
        {globalFilter && (
          <button
            className="tf-clear"
            onClick={() => onFilterChange('')}
            aria-label="Clear filter"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="#AC9E9E" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6"  y2="18"/>
              <line x1="6"  y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default TableFilter;