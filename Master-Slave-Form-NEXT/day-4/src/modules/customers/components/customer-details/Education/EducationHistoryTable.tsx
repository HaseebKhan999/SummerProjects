'use client';

import { TreeDataTable } from '@/components/tree-view/TreeDataTable';
import { useEducationHistoryQuery } from '../../../hooks/useEducationHistoryQuery';
import { useCustomerDetailStore } from '../../../stores/CustomerDetailStoreProvider';
import { educationColumns } from './educationColumns';
import type { EducationRecord } from '../../../schemas/education.schema';

export function EducationHistoryTable() {
  const empId = useCustomerDetailStore((s) => s.empId);
  const { records, isLoading } = useEducationHistoryQuery(empId);

  if (isLoading) return <p className="ct-loading">Loading education history...</p>;

  return (
    <TreeDataTable<EducationRecord>
      data={records}
      columns={educationColumns}
      getSubRows={(row) => row.children}
      getRowId={(row) => row.id}
      collapsibleColumnIds={['order', 'level']}
    />
  );
}