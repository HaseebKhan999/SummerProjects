import { ColumnDef } from '@tanstack/react-table';
import { DocumentDetailsRecord } from '@/types';
import { DOCUMENT_SLOT_CONFIGS } from './index';

const DOCUMENT_TYPE_OPTIONS = DOCUMENT_SLOT_CONFIGS.map((c) => ({
  value: c.label,
  label: c.label,
}));

const STATUS_FILTER_OPTIONS = [
  { value: 'Uploaded', label: 'Uploaded' },
  { value: 'Missing',  label: 'Missing'  },
];

export const documentColumns: ColumnDef<DocumentDetailsRecord>[] = [
  {
    id:          'customerName',
    accessorKey: 'customerName',
    header:      'Customer',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
  {
    id:          'documentType',
    accessorKey: 'documentType',
    header:      'Document Type',
    filterFn:    'equalsString',
    meta:        { filterType: 'select', options: DOCUMENT_TYPE_OPTIONS },
  },
  {
    id:          'status',
    accessorKey: 'status',
    header:      'Status',
    filterFn:    'equalsString',
    meta:        { filterType: 'select', options: STATUS_FILTER_OPTIONS },
  },
  {
    id:          'fileName',
    accessorKey: 'fileName',
    header:      'File Name',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
];