import { z } from 'zod';

export const compensationLineItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  amount: z.number(),
});

export const compensationSchema = z.object({
  payPeriod: z.string(),
  currency: z.string(),
  earnings: z.array(compensationLineItemSchema),
  deductions: z.array(compensationLineItemSchema),
});

export type CompensationLineItem = z.infer<typeof compensationLineItemSchema>;
export type Compensation = z.infer<typeof compensationSchema>;