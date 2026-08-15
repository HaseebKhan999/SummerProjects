'use client';

import { CustomerFormProps, AnyForm, DocumentFile, DocumentSlot } from '@/types';
import {
  STATUS_OPTIONS, MARITAL_OPTIONS, GENDER_OPTIONS,
  CUSTOMER_FIELD_LABELS, FORM_TABS,
} from '@/modules/customers/constants';
import { getButtonConfig }  from '@/modules/customers/constants/buttonConfig';
import { customerSchema }   from '@/modules/customers/schemas/customerSchema';
import { CustomerFormData } from '@/types';

import TextInput     from '@/components/forms/TextInput';
import Dropdown      from '@/components/forms/Dropdown';
import DatePicker    from '@/components/forms/DatePicker';
import FormTabs      from './FormTabs';
import EndDateForm   from './ProgressForm';
import DocumentsForm from './DocumentsForm';
import FormFooter    from './FormFooter';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Field = any;

interface CustomerFormExtendedProps extends CustomerFormProps {
  endDateForm:      AnyForm;
  activeTab:        ReturnType<typeof import('@/modules/customers/hooks/useCustomerTabs')['useCustomerTabs']>['activeTab'];
  isFirstTab:       boolean;
  isLastTab:        boolean;
  basicTouched:     boolean;
  endDateTouched:   boolean;
  documents:        DocumentFile[];
  onAddDocument:    (doc: DocumentFile) => void;
  onRemoveDocument: (slot: DocumentSlot) => void;
  onTabChange:      (id: import('@/types').TabId) => void;
  onFirst:          () => void;
  onPrev:           () => void;
  onNext:           () => void;
  onLast:           () => void;
}

const CustomerForm = ({
  form,
  mode,
  onSubmit,
  onDiscard,
  onStartEdit,
  onCancelEdit,
  endDateForm,
  activeTab,
  isFirstTab,
  isLastTab,
  basicTouched,
  endDateTouched,
  documents,
  onAddDocument,
  onRemoveDocument,
  onTabChange,
  onFirst,
  onPrev,
  onNext,
  onLast,
}: CustomerFormExtendedProps) => {
  const isReadOnly = mode === 'view';
  const { submitLabel, discardLabel } = getButtonConfig(mode);

  const handleSubmitClick  = mode === 'view' ? onStartEdit : onSubmit;
  const handleDiscardClick = mode === 'edit' ? onCancelEdit : onDiscard;

  const getTanstackError = (errors: unknown[]): string => {
    if (errors.length === 0) return '';
    const err = errors[0];
    if (typeof err === 'string') return err;
    if (err && typeof err === 'object' && 'message' in err)
      return (err as { message: string }).message;
    return String(err);
  };

  const getBasicError = (field: Field, fieldName: keyof CustomerFormData): string => {
    if (field.state.meta.isTouched) return getTanstackError(field.state.meta.errors);
    if (basicTouched) {
      const result = customerSchema.safeParse(form.state.values);
      if (!result.success) {
        const fieldError = result.error.errors.find((e) => e.path[0] === fieldName);
        return fieldError?.message ?? '';
      }
    }
    return '';
  };

  return (
    <div className="customer-form-card">

      <FormTabs
        tabs={FORM_TABS}
        activeTab={activeTab}
        onTabChange={onTabChange}
      />

      {activeTab === 'basic' && (
        <>
          <div className="customer-form-row">
            <div className="customer-form-col">
              <form.Field name="firstName">
                {(field: Field) => (
                  <TextInput
                    label={CUSTOMER_FIELD_LABELS.firstName}
                    id="firstName"
                    value={field.state.value}
                    onChange={field.handleChange}
                    readOnly={isReadOnly}
                    error={getBasicError(field, 'firstName')}
                  />
                )}
              </form.Field>
            </div>
            <div className="customer-form-col">
              <form.Field name="lastName">
                {(field: Field) => (
                  <TextInput
                    label={CUSTOMER_FIELD_LABELS.lastName}
                    id="lastName"
                    value={field.state.value}
                    onChange={field.handleChange}
                    readOnly={isReadOnly}
                    error={getBasicError(field, 'lastName')}
                  />
                )}
              </form.Field>
            </div>
            <div className="customer-form-col">
              <form.Field name="email">
                {(field: Field) => (
                  <TextInput
                    label={CUSTOMER_FIELD_LABELS.email}
                    id="email"
                    type="email"
                    value={field.state.value}
                    onChange={field.handleChange}
                    readOnly={isReadOnly}
                    error={getBasicError(field, 'email')}
                  />
                )}
              </form.Field>
            </div>
          </div>

          <div className="customer-form-row">
            <div className="customer-form-col">
              <form.Field name="status">
                {(field: Field) => (
                  <Dropdown
                    label={CUSTOMER_FIELD_LABELS.status}
                    id="status"
                    value={field.state.value}
                    onChange={field.handleChange}
                    options={STATUS_OPTIONS}
                    disabled={isReadOnly}
                    error={getBasicError(field, 'status')}
                  />
                )}
              </form.Field>
            </div>
            <div className="customer-form-col">
              <form.Field name="maritalStatus">
                {(field: Field) => (
                  <Dropdown
                    label={CUSTOMER_FIELD_LABELS.maritalStatus}
                    id="maritalStatus"
                    value={field.state.value}
                    onChange={field.handleChange}
                    options={MARITAL_OPTIONS}
                    disabled={isReadOnly}
                    error={getBasicError(field, 'maritalStatus')}
                  />
                )}
              </form.Field>
            </div>
            <div className="customer-form-col">
              <form.Field name="gender">
                {(field: Field) => (
                  <Dropdown
                    label={CUSTOMER_FIELD_LABELS.gender}
                    id="gender"
                    value={field.state.value}
                    onChange={field.handleChange}
                    options={GENDER_OPTIONS}
                    disabled={isReadOnly}
                    error={getBasicError(field, 'gender')}
                  />
                )}
              </form.Field>
            </div>
          </div>

          <div className="customer-form-row">
            <div className="customer-form-col">
              <form.Field name="startDate">
                {(field: Field) => (
                  <DatePicker
                    label={CUSTOMER_FIELD_LABELS.startDate}
                    id="startDate"
                    value={field.state.value}
                    onChange={field.handleChange}
                    readOnly={isReadOnly}
                    error={getBasicError(field, 'startDate')}
                  />
                )}
              </form.Field>
            </div>
          </div>
        </>
      )}

      {activeTab === 'endDate' && (
        <EndDateForm
          form={endDateForm}
          mode={mode}
          endDateTouched={endDateTouched}
        />
      )}

      {activeTab === 'documents' && (
        <DocumentsForm
          documents={documents}
          onAdd={onAddDocument}
          onRemove={onRemoveDocument}
          readOnly={isReadOnly}
        />
      )}

      <FormFooter
        isFirstTab={isFirstTab}
        isLastTab={isLastTab}
        submitLabel={submitLabel}
        discardLabel={discardLabel}
        onFirst={onFirst}
        onPrev={onPrev}
        onNext={onNext}
        onLast={onLast}
        onSubmit={handleSubmitClick}
        onDiscard={handleDiscardClick}
      />
    </div>
  );
};

export default CustomerForm;