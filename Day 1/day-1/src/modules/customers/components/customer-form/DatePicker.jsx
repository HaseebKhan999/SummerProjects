
import { useRef } from 'react';

const DatePicker = ({ label, id, value, onChange, readOnly = false }) => {
  const inputRef = useRef(null);

  const handleIconClick = () => {
    if (!readOnly) inputRef.current?.showPicker();
  };

  return (
    <div className="dp-wrapper">
      <div className={`dp-box ${readOnly ? 'dp-box--readonly' : ''}`}>
        {label && (
          <label htmlFor={id} className="dp-label">{label}</label>
        )}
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="#AC9E9E" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="3" ry="3"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8"  y1="2" x2="8"  y2="6"/>
            <line x1="3"  y1="10" x2="21" y2="10"/>
          </svg>
        </span>
      </div>
    </div>
  );
};

export default DatePicker;