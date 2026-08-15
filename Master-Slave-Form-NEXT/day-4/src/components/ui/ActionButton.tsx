'use client';

interface ActionButtonProps {
  onClick: () => void;
  variant: 'submit' | 'discard';
  label?: string;
  disabled?: boolean;
}

const CONFIGS = {
  submit:  { defaultLabel: 'Submit',  tooltip: 'Save record',      className: 'ab-btn-primary'   },
  discard: { defaultLabel: 'Discard', tooltip: 'Clear all fields', className: 'ab-btn-secondary' },
};

const ActionButton = ({ onClick, variant, label, disabled = false }: ActionButtonProps) => {
  const { defaultLabel, tooltip, className } = CONFIGS[variant];

  return (
    <div className="ab-wrapper">
      <button
        onClick={onClick}
        disabled={disabled}
        className={`ab-btn ${className}`}
      >
        {label ?? defaultLabel}
      </button>
      <span className="ab-tooltip">{tooltip}</span>
    </div>
  );
};

export default ActionButton;