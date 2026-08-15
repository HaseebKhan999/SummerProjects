const Dropdown = ({ label, id, value, onChange, options = [], placeholder = 'Select...', disabled = false }) => {
  return (
    <div className="dd-wrapper">
      <div className={`dd-box ${disabled ? 'dd-box--disabled' : ''}`}>
        {label && (
          <label htmlFor={id} className="dd-label">{label}</label>
        )}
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
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 8L0 0H12L6 8Z" fill="#AC9E9E"/>
          </svg>
        </span>
      </div>
    </div>
  );
};
 
export default Dropdown;
 