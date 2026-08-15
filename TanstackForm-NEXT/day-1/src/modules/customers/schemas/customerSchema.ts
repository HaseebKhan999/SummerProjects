import { z } from 'zod';

export const customerSchema = z.object({
  firstName:     z.string()
                  .min(2, 'First name must be at least 2 characters')
                  .regex(/^[a-zA-Z\s]+$/, 'First name must contain only letters'),
  lastName:      z.string()
                  .min(1, 'Last name is required')
                  .min(2, 'Last name must be at least 2 characters')
                  .regex(/^[a-zA-Z\s]+$/, 'Last name must contain only letters'),
  email:         z.string()
                  .min(1, 'Email is required')
                  .email('Enter a valid email address'),
  status:        z.string().min(1, 'Progress status is required'),
  maritalStatus: z.string().min(1, 'Marital status is required'),
  gender:        z.string().min(1, 'Gender is required'),
  startDate:     z.string().min(1, 'Start date is required'),
});

export type CustomerSchemaErrors = Partial<Record<keyof z.infer<typeof customerSchema>, string>>;