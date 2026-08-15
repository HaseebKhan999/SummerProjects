
 
const DiscardButton = ({ onClick, label = 'Discard' }) => {
  return (
    <div className="db-wrapper">
      <button
        onClick={onClick}
        className="db-btn"
      >
        {label}
      </button>
      <span className="db-tooltip">Clear all fields</span>
    </div>
  );
};
 
export default DiscardButton;
 