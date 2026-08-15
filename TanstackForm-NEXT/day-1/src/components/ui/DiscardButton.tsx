'use client';

interface DiscardButtonProps {
  onClick: () => void;
  label?: string;
}

const DiscardButton = ({
  onClick,
  label = 'Discard',
}: DiscardButtonProps) => {
  return (
    <div className="db-wrapper">
      <button onClick={onClick} className="db-btn">
        {label}
      </button>
      <span className="db-tooltip">Clear all fields</span>
    </div>
  );
};

export default DiscardButton;