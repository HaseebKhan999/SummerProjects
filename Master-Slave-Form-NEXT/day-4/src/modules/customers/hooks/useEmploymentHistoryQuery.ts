import { useQuery } from '@tanstack/react-query';
import { employmentHistoryQueryOptions } from '../queries/customerQueryOptions';

export const useEmploymentHistoryQuery = (empId: string) => {
  const { data, isLoading, isError } = useQuery(employmentHistoryQueryOptions(empId));

  return {
    records: data ?? [],
    isLoading,
    isError,
  };
};