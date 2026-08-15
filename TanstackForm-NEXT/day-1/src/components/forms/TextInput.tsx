'use client';

import { TextInputProps } from "@/types";
import { WarningIcon } from '@/assets/icons';

const TextInput = ({
  label,
  id,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  readOnly = false,
  error,
}: TextInputProps) => {
  return (
    <div className="ti-wrapper">
      <div className={`ti-box ${readOnly ? 'ti-box--readonly' : ''} ${error ? 'ti-box--error' : ''}`}>
        <label htmlFor={id} className="ti-label">{label}</label>
        <input
          id={id}
          type={type}
          value={value}
          onChange={readOnly ? undefined : (e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="ti-input"
          readOnly={readOnly}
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

export default TextInput;