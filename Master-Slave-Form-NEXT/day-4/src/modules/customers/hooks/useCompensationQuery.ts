import { useQuery } from '@tanstack/react-query';
import { compensationQueryOptions } from '../queries/customerQueryOptions';

export const useCompensationQuery = (empId: string) => {
  const { data: compensation, isLoading, isError } = useQuery(compensationQueryOptions(empId));

  return {
    compensation,
    isLoading,
    isError,
  };
};