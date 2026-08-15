'use client';

import '@/styles/newrecord.css';
import { useCustomerDetails } from '@/modules/customers/hooks/Usecustomerdetails';
import { useCustomerForm }    from '@/modules/customers/hooks/useCustomerForm';
import { Suspense }           from 'react';
import CustomerTable          from '@/modules/customers/components/customer-table/CustomerTable';
import NavButton              from '@/components/ui/NavButton';
import { PlusIcon }           from '@/assets/icons';

const CustomersContent = () => {
  const { customerDetails, isLoading, isError } = useCustomerDetails();
  const { handleView, handleEdit, handleDelete } = useCustomerForm();

  if (isError) return (
    <div className="cp-wrapper">
      <p style={{ color: '#e05252', fontSize: '14px' }}>
        Failed to load records. Please refresh.
      </p>
    </div>
  );

  return (
    <div className="cp-wrapper">
      <div className="cp-header">
        <div className="cp-header-left">
          <h1 className="cp-title">Customers</h1>
          <p className="cp-subtitle">Manage your customer records</p>
        </div>
        <NavButton
          href="/customers/create"
          label="Add Entry"
          variant="primary"
          icon={<PlusIcon />}
        />
      </div>

      <CustomerTable
        records={customerDetails}
        isLoading={isLoading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

const CustomersPage = () => {
  return (
    <Suspense fallback={
      <div className="cp-wrapper">
        <p style={{ color: '#AC9E9E', fontSize: '13px' }}>Loading...</p>
      </div>
    }>
      <CustomersContent />
    </Suspense>
  );
};

export default CustomersPage;