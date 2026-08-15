import { useQuery } from '@tanstack/react-query';
import { customerAssignmentsQueryOptions } from '../queries/customerQueryOptions';

export const useCustomerAssignmentsQuery = (empId: string) => {
  const { data, isLoading, isError, isFetching, error } = useQuery(
    customerAssignmentsQueryOptions(empId)
  );

  return {
    records: data ?? [],
    isLoading,
    isError,
    isFetching,
    error,
  };
};