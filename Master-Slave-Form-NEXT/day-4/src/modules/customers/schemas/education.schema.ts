import { z } from 'zod';

export const educationLevelEnum = z.enum([
  'Institution',
  'Qualification',
  'Major',
]);

export type EducationLevel = z.infer<typeof educationLevelEnum>;

export type EducationRecord = {
  id: string;
  order: string;
  level: EducationLevel;
  title: string;
  children?: EducationRecord[];
};

export const educationRecordSchema: z.ZodType<EducationRecord> = z.lazy(() =>
  z.object({
    id: z.string(),
    order: z.string(),
    level: educationLevelEnum,
    title: z.string(),
    children: z.array(educationRecordSchema).optional(),
  })
);

export const educationRecordsSchema = z.array(educationRecordSchema);