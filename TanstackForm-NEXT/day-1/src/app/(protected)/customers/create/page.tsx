'use client';

import { Suspense } from 'react';
import '@/styles/newrecord.css';
import { useCustomerForm }   from '@/modules/customers/hooks/useCustomerForm';
import { useCustomersQuery } from '@/modules/customers/hooks/useCustomersQuery';
import CustomerForm          from '@/modules/customers/components/customer-form/Customerform';
import NavButton             from '@/components/ui/NavButton';
import { BackIcon }          from '@/assets/icons';

const CreateCustomerContent = () => {
  const { isLoading } = useCustomersQuery();
  const {
    form,
    endDateForm,
    mode,
    activeTab,
    isFirstTab,
    isLastTab,
    basicTouched,
    endDateTouched,
    documents,
    handleSubmit,
    handleDiscard,
    handleStartEdit,
    handleCancelEdit,
    addDocument,
    removeDocument,
    goToTab,
    goToFirst,
    goToLast,
    goToNext,
    goToPrev,
  } = useCustomerForm();

  if (isLoading) return (
    <div className="cp-wrapper">
      <p style={{ color: '#AC9E9E', fontSize: '13px' }}>Loading...</p>
    </div>
  );

  return (
    <div className="cp-wrapper">
      <div className="cp-header">
        <div className="cp-header-left">
          <h1 className="cp-title">
            {mode === 'create' ? 'New Customer'  :
             mode === 'edit'   ? 'Edit Customer' :
                                 'View Customer'}
          </h1>
          <p className="cp-subtitle">
            {mode === 'create' ? 'Fill in the details to add a new customer' :
             mode === 'edit'   ? 'Update the customer record'                :
                                 'Viewing customer record'}
          </p>
        </div>
        <NavButton
          href="/customers"
          label="View Records"
          variant="secondary"
          icon={<BackIcon />}
        />
      </div>

      <CustomerForm
        form={form}
        endDateForm={endDateForm}
        mode={mode}
        activeTab={activeTab}
        isFirstTab={isFirstTab}
        isLastTab={isLastTab}
        basicTouched={basicTouched}
        endDateTouched={endDateTouched}
        documents={documents}
        onAddDocument={addDocument}
        onRemoveDocument={removeDocument}
        onSubmit={handleSubmit}
        onDiscard={handleDiscard}
        onStartEdit={handleStartEdit}
        onCancelEdit={handleCancelEdit}
        onTabChange={goToTab}
        onFirst={goToFirst}
        onPrev={goToPrev}
        onNext={goToNext}
        onLast={goToLast}
      />
    </div>
  );
};

const CreateCustomerPage = () => {
  return (
    <Suspense fallback={
      <div className="cp-wrapper">
        <p style={{ color: '#AC9E9E', fontSize: '13px' }}>Loading...</p>
      </div>
    }>
      <CreateCustomerContent />
    </Suspense>
  );
};

export default CreateCustomerPage;