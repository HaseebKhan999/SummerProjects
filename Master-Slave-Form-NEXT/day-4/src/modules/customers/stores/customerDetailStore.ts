import { createStore } from 'zustand/vanilla';
import { CustomerListItem } from '@/types';
import { CustomerFormValues } from '../schemas/customer.schema';

export type AssignmentFormMode = 'add' | 'view' | 'edit';

export interface CustomerDetailState {
  // Set once at creation, treated as read-only context data.
  empId: string;
  customer: CustomerFormValues;
  orderedIds: string[];

  // Actual UI state.
  mode: AssignmentFormMode;
  activeRecord: CustomerListItem | null;

  // Pure state transitions — no side effects (no queryClient, no router).
  // Side-effecting actions (cache writes, navigation) live in hooks that
  // call these, kept separate so the store itself stays framework-agnostic.
  setMode: (mode: AssignmentFormMode) => void;
  setActiveRecord: (record: CustomerListItem | null) => void;
  viewRecord: (record: CustomerListItem) => void;
  editRecord: (record: CustomerListItem) => void;
  editActive: () => void;
  backToAdd: () => void;
  backFromEdit: () => void;
}

interface CreateStoreArgs {
  empId: string;
  customer: CustomerFormValues;
  orderedIds: string[];
}

export const createCustomerDetailStore = ({ empId, customer, orderedIds }: CreateStoreArgs) =>
  createStore<CustomerDetailState>((set) => ({
    empId,
    customer,
    orderedIds,
    mode: 'add',
    activeRecord: null,

    setMode: (mode) => set({ mode }),
    setActiveRecord: (record) => set({ activeRecord: record }),
    viewRecord: (record) => set({ activeRecord: record, mode: 'view' }),
    editRecord: (record) => set({ activeRecord: record, mode: 'edit' }),
    editActive: () => set({ mode: 'edit' }),
    backToAdd: () => set({ activeRecord: null, mode: 'add' }),
    backFromEdit: () => set({ mode: 'view' }),
  }));