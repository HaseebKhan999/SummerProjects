import { useQuery, useQueryClient } from '@tanstack/react-query';
import { customersListQueryOptions, customerDetailQueryOptions } from '../queries/customerQueryOptions';
import { Customer } from '@/types';

export const useCustomersQuery = () => {
  const queryClient = useQueryClient();

  // Cache-first list query
  const {
    data,
    isLoading,
    isError,
    isFetching,
    error,
  } = useQuery(customersListQueryOptions);

  // Manually read a single record from cache — no network call
  const getCustomerFromCache = (id: number): Customer | undefined => {
    // First try the list cache
    const list = queryClient.getQueryData<Customer[]>(
      customersListQueryOptions.queryKey
    );
    const fromList = list?.find((r) => r.id === id);
    if (fromList) return fromList;

    // Fall back to detail cache if available
    return queryClient.getQueryData<Customer>(
      customerDetailQueryOptions(id).queryKey
    );
  };

  // Prefetch a single customer into cache
  const prefetchCustomer = (id: number) =>
    queryClient.prefetchQuery(customerDetailQueryOptions(id));

  return {
    records:              data ?? [],
    isLoading,
    isError,
    isFetching,
    error,
    getCustomerFromCache,
    prefetchCustomer,
  };
};