
const SubmitButton = ({ onClick, label = 'Submit', disabled = false }) => {
  return (
    <div className="sb-wrapper">
      <button
        onClick={onClick}
        disabled={disabled}
        className="sb-btn"
      >
        {label}
      </button>
      <span className="sb-tooltip">Save record</span>
    </div>
  );
};
 
export default SubmitButton;