'use client';

import { TreeDataTable } from '@/components/tree-view/TreeDataTable';
import { useEmploymentHistoryQuery } from '../../../hooks/useEmploymentHistoryQuery';
import { useCustomerDetailStore } from '../../../stores/CustomerDetailStoreProvider';
import { employmentColumns } from './employmentColumns';
import type { EmploymentRecord } from '../../../schemas/employment.schema';

export function EmploymentHistoryTable() {
  const empId = useCustomerDetailStore((s) => s.empId);
  const { records, isLoading } = useEmploymentHistoryQuery(empId);

  if (isLoading) return <p className="ct-loading">Loading employment history...</p>;

  return (
    <TreeDataTable<EmploymentRecord>
      data={records}
      columns={employmentColumns}
      getSubRows={(row) => row.children}
      getRowId={(row) => row.id}
      collapsibleColumnIds={['order', 'level']}
    />
  );
}