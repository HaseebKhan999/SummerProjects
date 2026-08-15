import { ColumnDef } from '@tanstack/react-table';
import { CustomerDetailsRecord } from '@/types';
import { MARITAL_OPTIONS, GENDER_OPTIONS } from './index';

export const customerColumns: ColumnDef<CustomerDetailsRecord>[] = [
  {
    id:          'id',
    accessorKey: 'id',
    header:      'ID',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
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
    id:          'email',
    accessorKey: 'email',
    header:      'Email Address',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
  {
    id:          'maritalStatus',
    accessorKey: 'maritalStatus',
    header:      'Marital Status',
    filterFn:    'equalsString',
    meta:        { filterType: 'select', options: MARITAL_OPTIONS },
  },
  {
    id:          'gender',
    accessorKey: 'gender',
    header:      'Gender Identity',
    filterFn:    'equalsString',
    meta:        { filterType: 'select', options: GENDER_OPTIONS },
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
    id:          'address',
    accessorKey: 'address',
    header:      'Address',
    filterFn:    'includesString',
    meta:        { filterType: 'text' },
  },
];