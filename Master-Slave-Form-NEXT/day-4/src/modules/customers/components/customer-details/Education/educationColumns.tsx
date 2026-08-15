import type { ColumnDef } from '@tanstack/react-table';
import type { EducationRecord } from '../../../schemas/education.schema';
import { EducationCell } from './EducationCell';

export const educationColumns: ColumnDef<EducationRecord, any>[] = [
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
    cell: ({ row }) => <EducationCell row={row} />,
  },
];