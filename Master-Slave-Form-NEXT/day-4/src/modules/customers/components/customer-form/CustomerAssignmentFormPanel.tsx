'use client';

import { useForm } from '@tanstack/react-form';
import { CustomerFormSection } from './CustomerFormSection';
import Controls from './Controls';
import { customerAssignmentFormSchema } from '../../schemas/customer.schema';
import { useAssignmentFormDisplay } from '../../hooks/useAssignmentFormDisplay';
import { useCustomerAssignmentActions } from '../../hooks/useCustomerAssignmentActions';
import { useCustomerNavigationActions } from '../../hooks/useCustomerNavigationActions';

export const CustomerAssignmentFormPanel = () => {
  const { mode, formDefaults, submitLabel, discardLabel, isViewMode } = useAssignmentFormDisplay();
  const { handleAssignmentSubmit, handleEditClick, handleBackClick } = useCustomerAssignmentActions();
  const {
    goFirst, goPrev, goNext, goLast,
    isFirstDisabled, isPrevDisabled, isNextDisabled, isLastDisabled,
  } = useCustomerNavigationActions();

  const form = useForm({
    defaultValues: formDefaults,
    validators: { onChange: customerAssignmentFormSchema },
    onSubmit: async ({ value }) => handleAssignmentSubmit(value),
  });

  const handleSubmitClick = () => {
    if (mode === 'view') handleEditClick();
    else form.handleSubmit();
  };

  return (
    <>
      <CustomerFormSection form={form} disabled={isViewMode} />

      <Controls
        onSubmit={handleSubmitClick}
        onDiscard={handleBackClick}
        onFirst={goFirst}
        onPrev={goPrev}
        onNext={goNext}
        onLast={goLast}
        isFirstDisabled={isFirstDisabled}
        isPrevDisabled={isPrevDisabled}
        isNextDisabled={isNextDisabled}
        isLastDisabled={isLastDisabled}
        submitLabel={submitLabel}
        discardLabel={discardLabel}
      />
    </>
  );
};