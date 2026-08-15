import { ColumnDef } from '@tanstack/react-table';
import { CustomerEndDateRecord } from '@/types';

export const endDateColumns: ColumnDef<CustomerEndDateRecord>[] = [
  {
    id:          'firstName',
    accessorKey: 'firstName',
    header:      'First Name',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
  {
    id:          'lastName',
    accessorKey: 'lastName',
    header:      'Last Name',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
  {
    id:          'country',
    accessorKey: 'country',
    header:      'Country',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
  {
    id:          'city',
    accessorKey: 'city',
    header:      'City',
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
  {
    id:          'address',
    accessorKey: 'address',
    header:      'Address',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
];