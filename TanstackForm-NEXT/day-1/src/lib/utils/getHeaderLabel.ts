import { FormMode } from '@/types';

const HEADER_LABELS: Record<FormMode, string> = {
  create: 'BASIC',
  view:   'VIEW RECORD',
  edit:   'EDIT RECORD',
};

export const getHeaderLabel = (mode: FormMode): string => {
  return HEADER_LABELS[mode];
};