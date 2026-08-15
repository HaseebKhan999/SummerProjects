// components/ViewModal.jsx
// Modal popup showing full record details (read-only)

const FIELD_LABELS = {
  firstName:     'First Name',
  lastName:      'Last Name',
  email:         'Email',
  status:        'Status',
  maritalStatus: 'Marital Status',
  gender:        'Gender',
  startDate:     'Estimated Start Date',
};

const ViewModal = ({ record, onClose }) => {
  if (!record) return null;

  return (
    <div className="vm-overlay" onClick={onClose}>
      <div className="vm-modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="vm-header">
          <h3 className="vm-title">Record Details</h3>
          <button className="vm-close" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="#AC9E9E" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6"  y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="vm-divider" />

        {/* Fields grid */}
        <div className="vm-grid">
          {Object.entries(FIELD_LABELS).map(([key, label]) => (
            <div className="vm-field" key={key}>
              <span className="vm-field-label">{label}</span>
              <span className="vm-field-value">{record[key] || '—'}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="vm-footer">
          <button className="vm-close-btn" onClick={onClose}>Close</button>
        </div>

      </div>
    </div>
  );
};

export default ViewModal;