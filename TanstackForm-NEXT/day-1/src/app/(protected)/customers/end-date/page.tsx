'use client';

import '@/styles/newrecord.css';
import { Suspense }          from 'react';
import { useCustomerDetails } from '@/modules/customers/hooks/Usecustomerdetails';
import EndDateTable          from '@/modules/customers/components/customer-table/ProgressTable';
import NavButton             from '@/components/ui/NavButton';
import { PlusIcon }          from '@/assets/icons';

const EndDateContent = () => {
  const { progressDetails, isLoading, isError } = useCustomerDetails();

  if (isError) return (
    <div className="cp-wrapper">
      <p style={{ color: '#e05252', fontSize: '14px' }}>
        Failed to load records. Please refresh.
      </p>
    </div>
  );

  return (
    <div className="cp-wrapper">

      {/* Page header */}
      <div className="cp-header">
        <div className="cp-header-left">
          <h1 className="cp-title">End Date Records</h1>
          <p className="cp-subtitle">View customer end date information</p>
        </div>
        <NavButton
          href="/customers/create"
          label="Add Entry"
          variant="primary"
          icon={<PlusIcon />}
        />
      </div>

      {/* Table */}
      <EndDateTable
        records={progressDetails}
        isLoading={isLoading}
      />

    </div>
  );
};

const EndDatePage = () => {
  return (
    <Suspense fallback={
      <div className="cp-wrapper">
        <p style={{ color: '#AC9E9E', fontSize: '13px' }}>Loading...</p>
      </div>
    }>
      <EndDateContent />
    </Suspense>
  );
};

export default EndDatePage;