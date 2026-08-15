import { queryOptions } from '@tanstack/react-query';
import { customersApi, endDateApi, documentsApi } from '../api/customersApi';
import { customerQueryKeys }        from './customerQueryKeys';

// ── Basic query options ───────────────────────────────────────────────

export const customersListQueryOptions = queryOptions({
  queryKey:             customerQueryKeys.lists(),
  queryFn:              customersApi.getAll,
  staleTime:            1000 * 60 * 5,
  gcTime:               1000 * 60 * 10,
  refetchOnMount:       'always',
  refetchOnWindowFocus: false,
  refetchOnReconnect:   true,
});

export const customerDetailQueryOptions = (id: number) =>
  queryOptions({
    queryKey:             customerQueryKeys.detail(id),
    queryFn:              () => customersApi.getById(id),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnWindowFocus: false,
    enabled:              !!id,
  });

// ── End date query options ────────────────────────────────────────────

export const endDateListQueryOptions = queryOptions({
  queryKey:             customerQueryKeys.endDate.lists(),
  queryFn:              endDateApi.getAll,
  staleTime:            1000 * 60 * 5,
  gcTime:               1000 * 60 * 10,
  refetchOnMount:       'always',
  refetchOnWindowFocus: false,
  refetchOnReconnect:   true,
});

export const endDateDetailQueryOptions = (id: number) =>
  queryOptions({
    queryKey:             customerQueryKeys.endDate.detail(id),
    queryFn:              () => endDateApi.getById(id),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnWindowFocus: false,
    enabled:              !!id,
  });

// ── Documents query options ───────────────────────────────────────────

export const documentsListQueryOptions = queryOptions({
  queryKey:             customerQueryKeys.documents.lists(),
  queryFn:              documentsApi.getAll,
  staleTime:            1000 * 60 * 5,
  gcTime:               1000 * 60 * 10,
  refetchOnMount:       'always',
  refetchOnWindowFocus: false,
  refetchOnReconnect:   true,
});

export const documentsDetailQueryOptions = (id: number) =>
  queryOptions({
    queryKey:             customerQueryKeys.documents.detail(id),
    queryFn:              () => documentsApi.getByCustomerId(id),
    staleTime:            1000 * 60 * 5,
    gcTime:               1000 * 60 * 10,
    refetchOnWindowFocus: false,
    enabled:              !!id,
  });