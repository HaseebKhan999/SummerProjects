'use client';

import { AnyForm, FormMode, CustomerEndDateData } from '@/types';
import { COUNTRY_OPTIONS, CITY_MAP, END_DATE_FIELD_LABELS } from '@/modules/customers/constants';
import { customerProgressSchema } from '@/modules/customers/schemas/customerProgressSchema';
import Dropdown   from '@/components/forms/Dropdown';
import DatePicker from '@/components/forms/DatePicker';
import TextArea   from '@/components/forms/TextArea';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Field = any;

interface EndDateFormProps {
  form:           AnyForm;
  mode:           FormMode;
  endDateTouched: boolean;
}

const EndDateForm = ({ form, mode, endDateTouched }: EndDateFormProps) => {
  const isReadOnly = mode === 'view';

  const getTanstackError = (errors: unknown[]): string => {
    if (errors.length === 0) return '';
    const err = errors[0];
    if (typeof err === 'string') return err;
    if (err && typeof err === 'object' && 'message' in err)
      return (err as { message: string }).message;
    return String(err);
  };

  const getEndDateError = (field: Field, fieldName: keyof CustomerEndDateData): string => {
    if (field.state.meta.isTouched) return getTanstackError(field.state.meta.errors);
    if (endDateTouched) {
      const result = customerProgressSchema.safeParse(form.state.values);
      if (!result.success) {
        const fieldError = result.error.errors.find(e => e.path[0] === fieldName);
        return fieldError?.message ?? '';
      }
    }
    return '';
  };

  return (
    <div className="end-date-form">

      <div className="customer-form-row">
        <div className="customer-form-col">
          <form.Field name="country">
            {(field: Field) => (
              <Dropdown
                label={END_DATE_FIELD_LABELS.country}
                id="country"
                value={field.state.value}
                onChange={(val) => {
                  field.handleChange(val);
                  form.setFieldValue('city', '');
                }}
                options={COUNTRY_OPTIONS}
                disabled={isReadOnly}
                error={getEndDateError(field, 'country')}
              />
            )}
          </form.Field>
        </div>

        <div className="customer-form-col">
          <form.Field name="city">
            {(field: Field) => {
              const country     = form.getFieldValue('country');
              const cityOptions = CITY_MAP[country] ?? [];
              return (
                <Dropdown
                  label={END_DATE_FIELD_LABELS.city}
                  id="city"
                  value={field.state.value}
                  onChange={field.handleChange}
                  options={cityOptions}
                  disabled={isReadOnly || !country}
                  placeholder={country ? 'Select city...' : 'Select country first'}
                  error={getEndDateError(field, 'city')}
                />
              );
            }}
          </form.Field>
        </div>

        <div className="customer-form-col">
          <form.Field name="estimatedEndDate">
            {(field: Field) => (
              <DatePicker
                label={END_DATE_FIELD_LABELS.estimatedEndDate}
                id="estimatedEndDate"
                value={field.state.value}
                onChange={field.handleChange}
                readOnly={isReadOnly}
                error={getEndDateError(field, 'estimatedEndDate')}
              />
            )}
          </form.Field>
        </div>
      </div>

      <div className="customer-form-row customer-form-row--single">
        <div className="customer-form-col customer-form-col--full">
          <form.Field name="address">
            {(field: Field) => (
              <TextArea
                label={END_DATE_FIELD_LABELS.address}
                id="address"
                value={field.state.value}
                onChange={field.handleChange}
                readOnly={isReadOnly}
                placeholder="Enter full address..."
                rows={4}
                error={getEndDateError(field, 'address')}
              />
            )}
          </form.Field>
        </div>
      </div>

    </div>
  );
};

export default EndDateForm;