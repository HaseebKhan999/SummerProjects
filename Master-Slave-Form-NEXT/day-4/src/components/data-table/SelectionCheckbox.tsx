'use client';

interface SelectionCheckboxProps {
  checked:       boolean;
  indeterminate?: boolean;
  onChange:      () => void;
  ariaLabel?:    string;
}

const SelectionCheckbox = ({
  checked,
  indeterminate = false,
  onChange,
  ariaLabel,
}: SelectionCheckboxProps) => {
  return (
    <label className="cs-checkbox-wrapper" aria-label={ariaLabel}>
      <input
        type="checkbox"
        className="cs-checkbox-input"
        checked={checked}
        ref={(el) => { if (el) el.indeterminate = indeterminate; }}
        onChange={onChange}
      />
      <span className="cs-checkbox-custom" />
    </label>
  );
};

export default SelectionCheckbox;