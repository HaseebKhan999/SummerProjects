'use client';

import { FormFieldProps } from '@/types';

export const FormField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  readOnly = false,
  disabled = false,
  required = false,
  error,
  options = [],
  rows = 3,
}: FormFieldProps) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    onChange?.(e.target.value);
  };

  const controlId = `field-${name}`;
  const cursorStyle = disabled ? { cursor: 'not-allowed' as const } : undefined;

  const renderControl = () => {
    if (readOnly) {
      return (
        <div id={controlId} className="form-field__readonly" style={cursorStyle}>
          {value || '\u00A0'}
        </div>
      );
    }

    switch (type) {
      case 'select':
        return (
          <select
            id={controlId}
            name={name}
            value={value}
            onChange={handleChange}
            onBlur={onBlur}
            className="form-field__select"
            required={required}
            disabled={disabled}
            style={cursorStyle}
          >
            <option value="" disabled hidden>
              {placeholder ?? 'Select...'}
            </option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case 'textarea':
        return (
          <textarea
            id={controlId}
            name={name}
            value={value}
            onChange={handleChange}
            onBlur={onBlur}
            placeholder={placeholder}
            rows={rows}
            className="form-field__textarea"
            required={required}
            disabled={disabled}
            style={cursorStyle}
          />
        );

      case 'date':
        return (
          <input
            id={controlId}
            name={name}
            type="date"
            value={value}
            onChange={handleChange}
            onBlur={onBlur}
            className="form-field__input"
            required={required}
            disabled={disabled}
            style={cursorStyle}
          />
        );

      case 'text':
      default:
        return (
          <input
            id={controlId}
            name={name}
            type="text"
            value={value}
            onChange={handleChange}
            onBlur={onBlur}
            placeholder={placeholder}
            className="form-field__input"
            required={required}
            disabled={disabled}
            style={cursorStyle}
          />
        );
    }
  };

  return (
    <div className={`form-field ${error ? 'form-field--error' : ''}`}>
      <label htmlFor={controlId} className="form-field__label">
        {label}
        {required && <span className="form-field__required">*</span>}
      </label>

      {renderControl()}

      {error && <span className="form-field__error-message">{error}</span>}
    </div>
  );
};