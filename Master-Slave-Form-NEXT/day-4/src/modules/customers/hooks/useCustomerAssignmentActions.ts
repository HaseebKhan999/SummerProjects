import { useQueryClient } from '@tanstack/react-query';
import { customerQueryKeys } from '../queries/customerQueryKeys';
import { getOrganizationCode } from '../constants';
import { CustomerAssignmentFormValues } from '../schemas/customer.schema';
import { CustomerListItem, TableId } from '@/types';
import { useCustomerDetailStore } from '../stores/CustomerDetailStoreProvider';

// Side-effecting actions: reads/writes the store for UI state, and writes
// to the React Query cache for data. Callable from ANY component under
// CustomerDetailStoreProvider — the row that triggers "delete" (deep
// inside the Summary tab) and the form that triggers "submit" (in the
// Master) both call this same hook directly, with zero props between them.
export const useCustomerAssignmentActions = () => {
  const queryClient = useQueryClient();
  const empId = useCustomerDetailStore((s) => s.empId);
  const mode = useCustomerDetailStore((s) => s.mode);
  const activeRecord = useCustomerDetailStore((s) => s.activeRecord);
  const viewRecord = useCustomerDetailStore((s) => s.viewRecord);
  const editRecord = useCustomerDetailStore((s) => s.editRecord);
  const editActive = useCustomerDetailStore((s) => s.editActive);
  const backToAdd = useCustomerDetailStore((s) => s.backToAdd);
  const backFromEdit = useCustomerDetailStore((s) => s.backFromEdit);
  const setActiveRecord = useCustomerDetailStore((s) => s.setActiveRecord);
  const setMode = useCustomerDetailStore((s) => s.setMode);

  const mutateAssignments = (updater: (old: CustomerListItem[]) => CustomerListItem[]) => {
    queryClient.setQueryData<CustomerListItem[]>(
      customerQueryKeys.assignments.byEmpId(empId),
      (old = []) => updater(old)
    );
  };

  const handleDeleteRow = (id: TableId) => {
    const positionId = String(id);
    mutateAssignments((old) => old.filter((r) => r.positionId !== positionId));
    if (activeRecord?.positionId === positionId) backToAdd();
  };

  const handleBackClick = () => {
    if (mode === 'edit') backFromEdit();
    else backToAdd();
  };

  const handleAssignmentSubmit = (values: CustomerAssignmentFormValues) => {
    const record: CustomerListItem = {
      empId: values.empId,
      personId: values.personId,
      employeeName: values.employeeName,
      employeeStatus: values.employeeStatus,
      organizationCode: getOrganizationCode(values.organizationName),
      organizationName: values.organizationName,
      role: values.role,
      positionId: values.positionId,
    };

    if (mode === 'edit' && activeRecord) {
      mutateAssignments((old) =>
        old.map((r) => (r.positionId === activeRecord.positionId ? record : r))
      );
      setActiveRecord(record);
      setMode('view');
    } else {
      mutateAssignments((old) => [...old, record]);
      backToAdd();
    }
  };

  return {
    handleViewRow: viewRecord,
    handleEditRow: editRecord,
    handleDeleteRow,
    handleEditClick: editActive,
    handleBackClick,
    handleAssignmentSubmit,
  };
};