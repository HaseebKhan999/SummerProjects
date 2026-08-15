import { customerSchema, CustomerSchemaErrors } from '../schemas/customerSchema';
import { CustomerFormData } from '@/types';

export const validateCustomerForm = (form: CustomerFormData): CustomerSchemaErrors => {
  const result = customerSchema.safeParse(form);

  if (result.success) return {};

  const errors: CustomerSchemaErrors = {};
  result.error.issues.forEach((issue) => {
    const field = issue.path[0] as keyof CustomerFormData;
    if (!errors[field]) errors[field] = issue.message;
  });

  return errors;
};