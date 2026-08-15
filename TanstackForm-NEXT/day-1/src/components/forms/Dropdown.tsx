'use client';

import { DropdownProps } from "@/types";
import { ChevronDownIcon, WarningIcon } from '@/assets/icons';

const Dropdown = ({
  label,
  id,
  value,
  onChange,
  options,
  placeholder = 'Select...',
  disabled = false,
  error,
}: DropdownProps) => {
  return (
    <div className="dd-wrapper">
      <div className={`dd-box ${disabled ? 'dd-box--disabled' : ''} ${error ? 'dd-box--error' : ''}`}>
        <label htmlFor={id} className="dd-label">{label}</label>
        <select
          id={id}
          value={value}
          onChange={disabled ? undefined : (e) => onChange(e.target.value)}
          className="dd-select"
          disabled={disabled}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <span className="dd-arrow" aria-hidden="true">
          <ChevronDownIcon />
        </span>
      </div>
      {error && (
        <p className="field-error">
          <WarningIcon />
          {error}
        </p>
      )}
    </div>
  );
};

export default Dropdown;