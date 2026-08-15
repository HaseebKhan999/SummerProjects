import { z } from 'zod';
import { ALL_DOCUMENT_SLOTS } from '../constants';

const ACCEPTED_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export const documentFileSchema = z.object({
  title: z.string().min(1, 'Document title is required'),
  file:  z
    .instanceof(File, { message: 'Please select a file' })
    .refine(
      (f) => ACCEPTED_TYPES.includes(f.type),
      'Only PDF, JPG, PNG, or WEBP files are accepted'
    )
    .refine(
      (f) => f.size <= MAX_SIZE,
      'File size must be 5MB or less'
    ),
});

// All 10 slots must be uploaded
export const documentsCompleteSchema = z.object(
  Object.fromEntries(
    ALL_DOCUMENT_SLOTS.map((slot) => [
      slot,
      z.object({
        title: z.string().min(1),
        url:   z.string().min(1),
      }, { required_error: `${slot} document is required` }),
    ])
  )
);

export type DocumentFileInput = z.infer<typeof documentFileSchema>;