import { useQuery, useQueryClient }           from '@tanstack/react-query';
import { endDateListQueryOptions, endDateDetailQueryOptions } from '../queries/customerQueryOptions';
import { CustomerEndDateRecord }              from '@/types';

export const useEndDateQuery = () => {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    isFetching,
    error,
  } = useQuery(endDateListQueryOptions);

  const getEndDateFromCache = (id: number): CustomerEndDateRecord | undefined => {
    const list = queryClient.getQueryData<CustomerEndDateRecord[]>(
      endDateListQueryOptions.queryKey
    );
    const fromList = list?.find((r) => r.id === id);
    if (fromList) return fromList;

    return queryClient.getQueryData<CustomerEndDateRecord>(
      endDateDetailQueryOptions(id).queryKey
    );
  };

  const prefetchEndDate = (id: number) =>
    queryClient.prefetchQuery(endDateDetailQueryOptions(id));

  return {
    endDateRecords: data ?? [],
    isLoading,
    isError,
    isFetching,
    error,
    getEndDateFromCache,
    prefetchEndDate,
  };
};