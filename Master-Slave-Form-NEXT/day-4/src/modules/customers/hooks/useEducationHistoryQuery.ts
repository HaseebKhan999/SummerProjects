import { useQuery } from '@tanstack/react-query';
import { educationHistoryQueryOptions } from '../queries/customerQueryOptions';

export const useEducationHistoryQuery = (empId: string) => {
  const { data, isLoading, isError } = useQuery(educationHistoryQueryOptions(empId));

  return {
    records: data ?? [],
    isLoading,
    isError,
  };
};