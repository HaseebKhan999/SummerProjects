import type { ColumnDef } from '@tanstack/react-table';
import type { WorkItem } from '../../schemas/workItem.schema';
import { TitleCell } from './TitleCell';

export const workItemColumns: ColumnDef<WorkItem, any>[] = [
  {
    id: 'order',
    header: 'Order',
    accessorKey: 'order',
    size: 8, // percentage of table width
  },
  {
    id: 'type',
    header: 'Work Item Type',
    accessorKey: 'type',
    size: 20,
  },
  {
    id: 'title',
    header: 'Title',
    size: 72,
    cell: ({ row }) => <TitleCell row={row} />,
  },
];