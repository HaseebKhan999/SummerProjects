'use client';

interface SubmitButtonProps {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}

const SubmitButton = ({
  onClick,
  label = 'Submit',
  disabled = false,
}: SubmitButtonProps) => {
  return (
    <div className="sb-wrapper">
      <button onClick={onClick} disabled={disabled} className="sb-btn">
        {label}
      </button>
      <span className="sb-tooltip">Save record</span>
    </div>
  );
};

export default SubmitButton;