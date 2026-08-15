import { useCustomerDetailStore } from '../stores/CustomerDetailStoreProvider';
import { buildAssignmentDefaults, assignmentToFormValues } from '../schemas/customer.schema';

// Pure derived display values — no side effects, just selectors + a
// couple of computed fields, callable from any component that needs to
// render based on the current mode/record.
export const useAssignmentFormDisplay = () => {
  const mode = useCustomerDetailStore((s) => s.mode);
  const activeRecord = useCustomerDetailStore((s) => s.activeRecord);
  const customer = useCustomerDetailStore((s) => s.customer);

  const formDefaults =
    mode === 'add' || !activeRecord
      ? buildAssignmentDefaults(customer)
      : assignmentToFormValues(activeRecord, customer);

  const formInstanceKey = mode === 'add' ? 'add' : `${mode}-${activeRecord?.positionId}`;
  const submitLabel = mode === 'view' ? 'Edit' : mode === 'edit' ? 'Update' : 'Submit';
  const discardLabel = mode === 'add' ? 'Discard' : 'Back';
  const isViewMode = mode === 'view';

  return { mode, formDefaults, formInstanceKey, submitLabel, discardLabel, isViewMode };
};