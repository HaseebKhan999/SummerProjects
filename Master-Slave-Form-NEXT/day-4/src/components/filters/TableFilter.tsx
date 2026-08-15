'use client';

import { TableFilterProps } from '@/types';
import { SearchIcon, CloseIcon } from '@/assets/icons';

const TableFilter = ({
  globalFilter,
  onFilterChange,
  placeholder = 'Search records...',
}: TableFilterProps) => {
  return (
    <div className="tf-wrapper">
      <div className="tf-box">
        <span className="tf-icon" aria-hidden="true">
          <SearchIcon />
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
            <CloseIcon />
          </button>
        )}
      </div>
    </div>
  );
};

export default TableFilter;