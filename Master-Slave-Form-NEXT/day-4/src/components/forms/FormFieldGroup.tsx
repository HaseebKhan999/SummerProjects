'use client';

import { FormField } from './FormField';
import { FieldConfig } from '@/types';

interface FormFieldGroupProps {
  form: any;
  fields: FieldConfig[];
  disabled?: boolean;
}

const getErrorMessage = (error: unknown): string | undefined => {
  if (!error) return undefined;
  if (typeof error === 'string') return error;
  if (typeof error === 'object' && 'message' in error) {
    return (error as { message: string }).message;
  }
  return undefined;
};

export const FormFieldGroup = ({ form, fields, disabled = false }: FormFieldGroupProps) => {
  return (
    <>
      {fields.map((config) => (
        <form.Field key={config.name} name={config.name}>
          {(field: any) => (
            <FormField
              label={config.label}
              name={config.name}
              type={config.type}
              value={field.state.value ?? ''}
              onChange={(val: string) => field.handleChange(val)}
              onBlur={field.handleBlur}
              placeholder={config.placeholder}
              readOnly={config.readOnly}
              disabled={disabled}
              required={config.required}
              options={config.options}
              rows={config.rows}
              error={getErrorMessage(field.state.meta.errors?.[0])}
            />
          )}
        </form.Field>
      ))}
    </>
  );
};