'use client';
import { PAGE_SIZE_OPTIONS } from '@/config';


interface PageSizeSelectorProps {
  pageSize:         number;
  onPageSizeChange: (size: number) => void;
}

const PageSizeSelector = ({ pageSize, onPageSizeChange }: PageSizeSelectorProps) => {
  return (
    <div className="tp-size-wrapper">
      <span className="tp-size-label">Rows per page</span>
      <select
        className="tp-size-select"
        value={pageSize}
        onChange={(e) => onPageSizeChange(Number(e.target.value))}
      >
        {PAGE_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>{size}</option>
        ))}
      </select>
    </div>
  );
};

export default PageSizeSelector;