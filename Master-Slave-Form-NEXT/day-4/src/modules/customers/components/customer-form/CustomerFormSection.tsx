'use client';

import { FormFieldGroup } from '@/components/forms/FormFieldGroup';
import { personalInfoFields } from '../../constants/personalInfoFields';

interface CustomerFormSectionProps {
  form: any;
  disabled?: boolean;
}

export const CustomerFormSection = ({ form, disabled = false }: CustomerFormSectionProps) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="customer-form-section"
    >
      <div className="form-field-row">
        <FormFieldGroup form={form} fields={personalInfoFields} disabled={disabled} />
      </div>
    </form>
  );
};