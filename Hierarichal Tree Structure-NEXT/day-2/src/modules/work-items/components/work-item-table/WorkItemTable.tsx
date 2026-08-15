'use client';

import { DataTable } from '@/components/data-table/DataTable';
import { mockWorkItems } from '../../constants/mockWorkItems';
import { workItemColumns } from './workItemColumns';
import type { WorkItem } from '../../schemas/workItem.schema';

export function WorkItemTable() {
  return (
    <DataTable<WorkItem>
      data={mockWorkItems}
      columns={workItemColumns}
      getSubRows={(row) => row.children}
      getRowId={(row) => row.id}
      collapsibleColumnIds={['order', 'type']}
    />
  );
}