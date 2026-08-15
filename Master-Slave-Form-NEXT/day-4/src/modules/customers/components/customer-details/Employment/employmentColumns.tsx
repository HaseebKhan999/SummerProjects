import type { ColumnDef } from '@tanstack/react-table';
import type { EmploymentRecord } from '../../../schemas/employment.schema';
import { EmploymentCell } from './EmploymentCell';

export const employmentColumns: ColumnDef<EmploymentRecord, any>[] = [
  {
    id: 'order',
    header: 'Order',
    accessorKey: 'order',
    size: 10,
  },
  {
    id: 'level',
    header: 'Level',
    accessorKey: 'level',
    size: 18,
  },
  {
    id: 'title',
    header: 'Title',
    size: 72,
    cell: ({ row }) => <EmploymentCell row={row} />,
  },
];