const RecordRow = ({ record, onView, isActive }) => {
  return (
    <div className={`rr-row ${isActive ? 'rr-row--active' : ''}`}>
      <div className="rr-fields">
        <div className="rr-field">
          <span className="rr-field-label">Name</span>
          <span className="rr-field-value">{record.firstName} {record.lastName}</span>
        </div>
        <div className="rr-field">
          <span className="rr-field-label">Email</span>
          <span className="rr-field-value">{record.email || '—'}</span>
        </div>
        <div className="rr-field">
          <span className="rr-field-label">Start Date</span>
          <span className="rr-field-value">{record.startDate || '—'}</span>
        </div>
      </div>
      <div className="rr-actions">
        <button className="rr-btn rr-btn-view" onClick={() => onView(record)}>
          View
        </button>
      </div>
    </div>
  );
};
 
export default RecordRow;