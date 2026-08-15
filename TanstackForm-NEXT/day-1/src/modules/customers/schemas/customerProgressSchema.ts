import { z } from 'zod';

export const customerProgressSchema = z.object({
  country: z.string().min(1, 'Country is required'),
  city:    z.string().min(1, 'City is required'),
  estimatedEndDate: z.string().min(1, 'Estimated end date is required'),
  address: z.string()
             .min(1,  'Address is required')
             .min(10, 'Address must be at least 10 characters'),
});

export type CustomerProgressSchemaErrors = Partial<Record<keyof z.infer<typeof customerProgressSchema>, string>>;