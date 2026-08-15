import { z } from 'zod';

export const employmentLevelEnum = z.enum([
  'Organization',
  'Position',
  'Assignment Period',
]);

export type EmploymentLevel = z.infer<typeof employmentLevelEnum>;

export type EmploymentRecord = {
  id: string;
  order: string;
  level: EmploymentLevel;
  title: string;
  children?: EmploymentRecord[];
};

export const employmentRecordSchema: z.ZodType<EmploymentRecord> = z.lazy(() =>
  z.object({
    id: z.string(),
    order: z.string(),
    level: employmentLevelEnum,
    title: z.string(),
    children: z.array(employmentRecordSchema).optional(),
  })
);

export const employmentRecordsSchema = z.array(employmentRecordSchema);