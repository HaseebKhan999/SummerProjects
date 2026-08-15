'use client';

import { useRef } from 'react';
import { CalendarIcon, WarningIcon } from '@/assets/icons';

interface DatePickerProps {
  label:     string;
  id:        string;
  value:     string;
  onChange:  (value: string) => void;
  readOnly?: boolean;
  error?:    string;
}

const DatePicker = ({
  label,
  id,
  value,
  onChange,
  readOnly = false,
  error,
}: DatePickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleIconClick = () => {
    if (!readOnly) inputRef.current?.showPicker();
  };

  return (
    <div className="dp-wrapper">
      <div className={`dp-box ${readOnly ? 'dp-box--readonly' : ''} ${error ? 'dp-box--error' : ''}`}>
        <label htmlFor={id} className="dp-label">{label}</label>
        <input
          ref={inputRef}
          id={id}
          type="date"
          value={value}
          onChange={readOnly ? undefined : (e) => onChange(e.target.value)}
          className="dp-input"
          readOnly={readOnly}
        />
        <span className="dp-icon" aria-hidden="true" onClick={handleIconClick}>
          <CalendarIcon />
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

export default DatePicker;