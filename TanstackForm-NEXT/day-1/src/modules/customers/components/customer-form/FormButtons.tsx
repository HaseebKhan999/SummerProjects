'use client';

import { FormMode, CustomerFormProps } from '@/types';
import { getButtonConfig } from '../../constants/buttonConfig';
import SubmitButton  from '@/components/ui/SubmitButton';
import DiscardButton from '@/components/ui/DiscardButton';

interface FormButtonsProps {
  mode: FormMode;
  onSubmit: CustomerFormProps['onSubmit'];
  onDiscard: CustomerFormProps['onDiscard'];
  onStartEdit: CustomerFormProps['onStartEdit'];
  onCancelEdit: CustomerFormProps['onCancelEdit'];
}

const FormButtons = ({ mode, onSubmit, onDiscard, onStartEdit, onCancelEdit }: FormButtonsProps) => {
  const { submitLabel, discardLabel } = getButtonConfig(mode);

  const handleSubmitClick  = mode === 'view' ? onStartEdit : onSubmit;
  const handleDiscardClick = mode === 'edit' ? onCancelEdit : onDiscard;

  return (
    <div className="customer-btn-row">
      <SubmitButton  onClick={handleSubmitClick}  label={submitLabel}  />
      <DiscardButton onClick={handleDiscardClick} label={discardLabel} />
    </div>
  );
};

export default FormButtons;