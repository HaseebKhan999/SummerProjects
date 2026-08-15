import { queryOptions } from '@tanstack/react-query';
import { customersApi } from '../api/customersApi';
import { customerQueryKeys } from './customerQueryKeys';

export const customersListQueryOptions = queryOptions({
  queryKey:             customerQueryKeys.lists(),
  queryFn:              customersApi.getCustomerList,
  staleTime:            1000 * 60 * 5,
  gcTime:               1000 * 60 * 10,
  refetchOnMount:       'always',
  refetchOnWindowFocus: false,
  refetchOnReconnect:   true,
});

export const customerDetailQueryOptions = (empId: string) =>
  queryOptions({
    queryKey:             customerQueryKeys.detail(empId),
    queryFn:              () => customersApi.getCustomerByEmpId(empId),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnWindowFocus: false,
    enabled:              !!empId,
  });

export const customerAssignmentsQueryOptions = (empId: string) =>
  queryOptions({
    queryKey:             customerQueryKeys.assignments.byEmpId(empId),
    queryFn:              () => customersApi.getByEmpId(empId),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnMount:       'always',
    refetchOnWindowFocus: false,
    enabled:              !!empId,
  });

export const educationHistoryQueryOptions = (empId: string) =>
  queryOptions({
    queryKey:             customerQueryKeys.education.byEmpId(empId),
    queryFn:              () => customersApi.getEducationHistory(empId),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnWindowFocus: false,
    enabled:              !!empId,
  });

export const employmentHistoryQueryOptions = (empId: string) =>
  queryOptions({
    queryKey:             customerQueryKeys.employment.byEmpId(empId),
    queryFn:              () => customersApi.getEmploymentHistory(empId),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnWindowFocus: false,
    enabled:              !!empId,
  });

export const compensationQueryOptions = (empId: string) =>
  queryOptions({
    queryKey:             customerQueryKeys.compensation.byEmpId(empId),
    queryFn:              () => customersApi.getCompensation(empId),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnWindowFocus: false,
    enabled:              !!empId,
  });