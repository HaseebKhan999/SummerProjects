'use client';

import { createContext, useContext, useState } from 'react';
import { useStore } from 'zustand';
import { createCustomerDetailStore, CustomerDetailState } from './customerDetailStore';
import { CustomerFormValues } from '../schemas/customer.schema';

type CustomerDetailStoreApi = ReturnType<typeof createCustomerDetailStore>;

const CustomerDetailStoreContext = createContext<CustomerDetailStoreApi | null>(null);

interface CustomerDetailStoreProviderProps {
  empId: string;
  customer: CustomerFormValues;
  orderedIds: string[];
  children: React.ReactNode;
}

// A NEW store is created per Provider mount. useState's lazy initializer
// (the `() => ...` form) runs exactly once, on first render, and is the
// React-19-safe way to do this — unlike useRef + `if (!ref.current)`,
// which mutates a ref during render and is no longer allowed.
//
// Since the parent page already remounts its content via key={empId}
// when navigating between customers, this Provider remounts too — giving
// every customer a fresh, isolated store automatically, with no manual
// reset needed.
export const CustomerDetailStoreProvider = ({
  empId,
  customer,
  orderedIds,
  children,
}: CustomerDetailStoreProviderProps) => {
  const [store] = useState<CustomerDetailStoreApi>(() =>
    createCustomerDetailStore({ empId, customer, orderedIds })
  );

  return (
    <CustomerDetailStoreContext.Provider value={store}>
      {children}
    </CustomerDetailStoreContext.Provider>
  );
};

// Any component under the Provider can call this with a selector to read
// only the slice it needs — no matter how deeply nested, no props required.
export function useCustomerDetailStore<T>(selector: (state: CustomerDetailState) => T): T {
  const store = useContext(CustomerDetailStoreContext);
  if (!store) {
    throw new Error('useCustomerDetailStore must be used within CustomerDetailStoreProvider');
  }
  return useStore(store, selector);
}