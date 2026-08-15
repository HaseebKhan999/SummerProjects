'use client';

import { WarningIcon } from '@/assets/icons';
import { TextAreaProps } from '@/types';

const TextArea = ({
  label,
  id,
  value,
  onChange,
  placeholder = '',
  readOnly = false,
  error,
  rows = 3,
}: TextAreaProps) => {
  return (
    <div className="ta-wrapper">
      <div className={`ta-box ${readOnly ? 'ta-box--readonly' : ''} ${error ? 'ta-box--error' : ''}`}>
        <label htmlFor={id} className="ta-label">{label}</label>
        <textarea
          id={id}
          value={value}
          onChange={readOnly ? undefined : (e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="ta-input"
          readOnly={readOnly}
          rows={rows}
          autoComplete="off"
        />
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

export default TextArea;