'use client';

import { MasterPart } from '@/components/master-slave/MasterPart';
import { CustomerAssignmentFormPanel } from '../customer-form/CustomerAssignmentFormPanel';
import { useCustomerDetailStore } from '../../stores/CustomerDetailStoreProvider';
import { useAssignmentFormDisplay } from '../../hooks/useAssignmentFormDisplay';

export const CustomerMaster = () => {
  const customer = useCustomerDetailStore((s) => s.customer);
  const { formInstanceKey } = useAssignmentFormDisplay();

  return (
    <MasterPart
      className="customer-master"
      recordNumber={555}
      recordLabel="Customer File"
      entityId={customer.empId}
      entityName={customer.employeeName}
    >
      {/* `key` must be set here, one level up — a component can't key itself.
          Everything CustomerAssignmentFormPanel needs, it now reads
          directly from the store/hooks below. */}
      <CustomerAssignmentFormPanel key={formInstanceKey} />
    </MasterPart>
  );
};