'use client';

import '@/styles/newrecord.css';
import { Suspense }          from 'react';
import { useCustomerDetails } from '@/modules/customers/hooks/Usecustomerdetails';
import DocumentsTable        from '@/modules/customers/components/customer-table/DocumentsTable';
import NavButton             from '@/components/ui/NavButton';
import { PlusIcon }          from '@/assets/icons';

const DocumentsContent = () => {
  const { documentDetails, isLoading, isError } = useCustomerDetails();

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
          <h1 className="cp-title">Document Records</h1>
          <p className="cp-subtitle">View uploaded customer documents</p>
        </div>
        <NavButton
          href="/customers/create"
          label="Add Entry"
          variant="primary"
          icon={<PlusIcon />}
        />
      </div>

      <DocumentsTable
        records={documentDetails}
        isLoading={isLoading}
      />

    </div>
  );
};

const DocumentsPage = () => {
  return (
    <Suspense fallback={
      <div className="cp-wrapper">
        <p style={{ color: '#AC9E9E', fontSize: '13px' }}>Loading...</p>
      </div>
    }>
      <DocumentsContent />
    </Suspense>
  );
};

export default DocumentsPage;