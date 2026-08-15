

import { useState } from 'react';

import SectionHeader from '../../../../modules/customers/components/customer-form/SectionHeader';
import TextInput     from '../../../../modules/customers/components/customer-form/TextInput';
import Dropdown      from '../../../../modules/customers/components/customer-form/Dropdown';
import DatePicker    from '../../../../modules/customers/components/customer-form/DatePicker';
import SubmitButton  from '../../../../modules/customers/components/customer-form/SubmitButton';
import DiscardButton from '../../../../modules/customers/components/customer-form/DiscardButton';
import RecordList    from '../../../../modules/customers/components/customer-details/RecordList';

import { STATUS_OPTIONS, MARITAL_OPTIONS, GENDER_OPTIONS } from '../../../../modules/customers/constants/index';

// ── Form modes ────────────────────────────────────────────────────────────────
// 'create'   → blank form, Submit + Discard buttons
// 'view'     → filled form, all fields read-only, Edit + Back buttons
// 'edit'     → filled form, all fields editable, Update + Cancel buttons

const EMPTY_FORM = {
  firstName: '', lastName: '', email: '',
  status: '', maritalStatus: '', gender: '', startDate: '',
};

const CreateCustomerPage = () => {
  const [form, setForm]       = useState(EMPTY_FORM);
  const [errors, setErrors]   = useState({});
  const [records, setRecords] = useState([]);
  const [mode, setMode]       = useState('create'); // 'create' | 'view' | 'edit'
  const [activeId, setActiveId] = useState(null);

  const setField = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim())  e.lastName  = 'Required';
    return e;
  };

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setRecords((prev) => [...prev, { ...form, id: Date.now() }]);
    setForm(EMPTY_FORM);
  };

  const handleUpdate = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setRecords((prev) =>
      prev.map((r) => (r.id === activeId ? { ...form, id: activeId } : r))
    );
    setMode('view'); // go back to view after saving
  };

  const handleDiscard = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setMode('create');
    setActiveId(null);
  };

  // View — load record into form as read-only
  const handleView = (record) => {
    const { id, ...fields } = record;
    setForm(fields);
    setActiveId(id);
    setMode('view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch from view → edit
  const handleStartEdit = () => setMode('edit');

  // Cancel edit → go back to view
  const handleCancelEdit = () => {
    // Restore original record values
    const original = records.find((r) => r.id === activeId);
    if (original) {
      setForm(Object.fromEntries(Object.entries(original).filter(([k]) => k !== 'id')));
    }
    setErrors({});
    setMode('view');
  };

  const isReadOnly = mode === 'view';

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="page-wrapper">
      <div className="form-card">

        {/* Section header changes based on mode */}
        <SectionHeader
          label={mode === 'create' ? 'BASIC' : mode === 'view' ? 'VIEW RECORD' : 'EDIT RECORD'}
        />

        {/* Row 1: Text inputs */}
        <div className="form-row">
          <div className="form-col">
            <TextInput label="First Name" id="firstName"
              value={form.firstName} onChange={setField('firstName')}
              readOnly={isReadOnly} />
            {errors.firstName && <p className="field-error">{errors.firstName}</p>}
          </div>
          <div className="form-col">
            <TextInput label="Last name" id="lastName"
              value={form.lastName} onChange={setField('lastName')}
              readOnly={isReadOnly} />
            {errors.lastName && <p className="field-error">{errors.lastName}</p>}
          </div>
          <div className="form-col">
            <TextInput label="Email" id="email" type="email"
              value={form.email} onChange={setField('email')}
              readOnly={isReadOnly} />
          </div>
        </div>

        {/* Row 2: Dropdowns */}
        <div className="form-row">
          <div className="form-col">
            <Dropdown label="Status" id="status"
              value={form.status} onChange={setField('status')}
              options={STATUS_OPTIONS} disabled={isReadOnly} />
          </div>
          <div className="form-col">
            <Dropdown label="Marital Status" id="maritalStatus"
              value={form.maritalStatus} onChange={setField('maritalStatus')}
              options={MARITAL_OPTIONS} disabled={isReadOnly} />
          </div>
          <div className="form-col">
            <Dropdown label="Gender" id="gender"
              value={form.gender} onChange={setField('gender')}
              options={GENDER_OPTIONS} disabled={isReadOnly} />
          </div>
        </div>

        {/* Row 3: Date picker */}
        <div className="form-row">
          <div className="form-col">
            <DatePicker label="Estimated Start Date" id="startDate"
              value={form.startDate} onChange={setField('startDate')}
              readOnly={isReadOnly} />
          </div>
        </div>

        {/* Row 4: Buttons — change based on mode */}
        <div className="btn-row">
          {mode === 'create' && (
            <>
              <SubmitButton  onClick={handleSubmit}  label="Submit"  />
              <DiscardButton onClick={handleDiscard} label="Discard" />
            </>
          )}
          {mode === 'view' && (
            <>
              <SubmitButton  onClick={handleStartEdit} label="Edit" />
              <DiscardButton onClick={handleDiscard}   label="Back" />
            </>
          )}
          {mode === 'edit' && (
            <>
              <SubmitButton  onClick={handleUpdate}     label="Update" />
              <DiscardButton onClick={handleCancelEdit} label="Cancel" />
            </>
          )}
        </div>

      </div>

      {/* Records list */}
      <RecordList
        records={records}
        onView={handleView}
        activeId={activeId}
        mode={mode}
      />
    </div>
  );
};

export default CreateCustomerPage;