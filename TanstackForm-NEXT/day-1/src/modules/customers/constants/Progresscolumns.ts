import { ColumnDef } from '@tanstack/react-table';
import { ProgressDetailsRecord } from '@/types';
import { STATUS_OPTIONS } from './index';

export const progressColumns: ColumnDef<ProgressDetailsRecord>[] = [
  {
    id:          'id',
    accessorKey: 'id',
    header:      'ID',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
  {
    id:          'status',
    accessorKey: 'status',
    header:      'Progress Status',
    filterFn:    'equalsString',
    meta:        { filterType: 'select', options: STATUS_OPTIONS },
  },
  {
    id:          'startDate',
    accessorKey: 'startDate',
    header:      'Estimated Start Date',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
  {
    id:          'estimatedEndDate',
    accessorKey: 'estimatedEndDate',
    header:      'Estimated End Date',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
];