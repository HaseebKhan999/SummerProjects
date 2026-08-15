'use client';

import { useMemo } from 'react';
import { DataTable } from '@/components/data-table/DataTable';
import { toTableRecords, CustomerTableRecord } from '../../utils/tableRecord';
import { customerColumns } from '../../constants/customerColumns';
import { useCustomerAssignmentsQuery } from '../../hooks/useCustomerAssignmentsQuery';
import { useCustomerDetailStore } from '../../stores/CustomerDetailStoreProvider';
import { useCustomerAssignmentActions } from '../../hooks/useCustomerAssignmentActions';

export const CustomerTable = () => {
  const empId = useCustomerDetailStore((s) => s.empId);
  const { handleViewRow, handleEditRow, handleDeleteRow } = useCustomerAssignmentActions();
  const { records: rawRecords, isLoading } = useCustomerAssignmentsQuery(empId);
  const records = useMemo(() => toTableRecords(rawRecords), [rawRecords]);

  if (isLoading) return (
    <div className="ct-wrapper">
      <p className="ct-loading">Loading records...</p>
    </div>
  );

  return (
    <DataTable<CustomerTableRecord>
      data={records}
      columns={customerColumns}
      storageKeyPrefix="customer-assignments"
      heading="Assignments"
      onView={handleViewRow}
      onEdit={handleEditRow}
      onDelete={handleDeleteRow}
    />
  );
};