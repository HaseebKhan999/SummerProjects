import { FormMode } from '@/types';

interface ButtonConfig {
  submitLabel: string;
  discardLabel: string;
}

const BUTTON_CONFIG: Record<FormMode, ButtonConfig> = {
  create: { submitLabel: 'Submit', discardLabel: 'Discard' },
  view:   { submitLabel: 'Edit',   discardLabel: 'Back'    },
  edit:   { submitLabel: 'Update', discardLabel: 'Cancel'  },
};

export const getButtonConfig = (mode: FormMode): ButtonConfig => {
  return BUTTON_CONFIG[mode];
};