'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { customerDetailQueryOptions, customersListQueryOptions } from '@/modules/customers/queries/customerQueryOptions';
import { useCustomerNavigation } from '@/modules/customers/hooks/useCustomerNavigation';
import { useCustomerRecordPrefetch } from '@/modules/customers/hooks/useCustomerRecordPrefetch';
import { useCustomerTabsPrefetch } from '@/modules/customers/hooks/useCustomerTabsPrefetch';
import { CustomerFormValues } from '@/modules/customers/schemas/customer.schema';
import { CustomerDetailStoreProvider } from '@/modules/customers/stores/CustomerDetailStoreProvider';
import { CustomerMaster } from '@/modules/customers/components/customer-master/CustomerMaster';
import { CustomerSlave } from '@/modules/customers/components/customer-slave/CustomerSlave';

export default function CustomerDetailPage() {
  const params = useParams<{ id: string }>();
  const empId = params.id;

  const { data: customer, isLoading, isError } = useQuery(
    customerDetailQueryOptions(empId)
  );
  const { data: customerList = [] } = useQuery(customersListQueryOptions);
  const { orderedIds } = useCustomerNavigation(customerList, empId);

  if (isLoading) {
    return <p className="customer-detail-page__loading">Loading customer...</p>;
  }

  if (isError || !customer) {
    return <p className="customer-detail-page__error">Customer not found.</p>;
  }

  return (
    <CustomerDetailContent
      key={empId}
      empId={empId}
      customer={customer}
      orderedIds={orderedIds}
    />
  );
}

interface CustomerDetailContentProps {
  empId: string;
  customer: CustomerFormValues;
  orderedIds: string[];
}

function CustomerDetailContent({ empId, customer, orderedIds }: CustomerDetailContentProps) {
  useCustomerRecordPrefetch(empId, orderedIds);
  useCustomerTabsPrefetch(empId);

  return (
    <CustomerDetailStoreProvider empId={empId} customer={customer} orderedIds={orderedIds}>
      <div className="customer-detail-page">
        <CustomerMaster />
        <CustomerSlave />
      </div>
    </CustomerDetailStoreProvider>
  );
}