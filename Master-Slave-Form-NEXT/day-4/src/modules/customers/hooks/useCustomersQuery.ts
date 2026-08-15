import { useQuery, useQueryClient } from '@tanstack/react-query';
import { customersListQueryOptions, customerDetailQueryOptions } from '../queries/customerQueryOptions';
import { CustomerListItem } from '@/types';

export const useCustomersQuery = () => {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    isFetching,
    error,
  } = useQuery(customersListQueryOptions);

  const getCustomerFromCache = (id: string): CustomerListItem | undefined => {
    const list = queryClient.getQueryData<CustomerListItem[]>(
      customersListQueryOptions.queryKey
    );
    const fromList = list?.find((r) => r.empId === id);
    if (fromList) return fromList;

    return queryClient.getQueryData<CustomerListItem>(
      customerDetailQueryOptions(id).queryKey
    );
  };

  const prefetchCustomer = (id: string) =>
    queryClient.prefetchQuery(customerDetailQueryOptions(id));

  return {
    records: data ?? [],
    isLoading,
    isError,
    isFetching,
    error,
    getCustomerFromCache,
    prefetchCustomer,
  };
};