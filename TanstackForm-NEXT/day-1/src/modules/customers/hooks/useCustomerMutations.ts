import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../api/customersApi';
import { customersListQueryOptions } from '../queries/customerQueryOptions';
import { Customer, CustomerFormData } from '@/types';

export const useCustomerMutations = () => {
  const queryClient = useQueryClient();

  const listQueryKey = customersListQueryOptions.queryKey;

  // ── Create ────────────────────────────────────────────────────────────
  const createMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CustomerFormData }) =>
      customersApi.create(id, data),

    // Optimistically add to cache before API resolves
    onMutate: async ({ id, data }: { id: number; data: CustomerFormData }) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });

      const previous = queryClient.getQueryData<Customer[]>(listQueryKey);

      queryClient.setQueryData<Customer[]>(listQueryKey, (old = []) => [
        ...old,
        { ...data, id },
      ]);

      return { previous };
    },

    // Roll back cache if API fails
    onError: (_err, _data, context) => {
      if (context?.previous) {
        queryClient.setQueryData<Customer[]>(listQueryKey, context.previous);
      }
    },

    // Sync cache with real API response
    onSuccess: (created: Customer) => {
      queryClient.setQueryData<Customer[]>(listQueryKey, (old = []) =>
        old.map((r) => (r.id === created.id ? created : r))
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  // ── Update ────────────────────────────────────────────────────────────
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CustomerFormData }) =>
      customersApi.update(id, data),

    // Optimistically update in cache before API resolves
    onMutate: async ({ id, data }: { id: number; data: CustomerFormData }) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });

      const previous = queryClient.getQueryData<Customer[]>(listQueryKey);

      queryClient.setQueryData<Customer[]>(listQueryKey, (old = []) =>
        old.map((r) => (r.id === id ? { ...data, id } : r))
      );

      return { previous };
    },

    // Roll back cache if API fails
    onError: (_err, _data, context) => {
      if (context?.previous) {
        queryClient.setQueryData<Customer[]>(listQueryKey, context.previous);
      }
    },

    // Sync cache with real API response
    onSuccess: (updated: Customer) => {
      queryClient.setQueryData<Customer[]>(listQueryKey, (old = []) =>
        old.map((r) => (r.id === updated.id ? updated : r))
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  // ── Delete ────────────────────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: (id: number) => customersApi.delete(id),

    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });

      const previous = queryClient.getQueryData<Customer[]>(listQueryKey);

      queryClient.setQueryData<Customer[]>(listQueryKey, (old = []) =>
        old.filter((r) => r.id !== id)
      );

      return { previous };
    },

    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData<Customer[]>(listQueryKey, context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  return {
    createCustomer: createMutation.mutate,
    updateCustomer: updateMutation.mutate,
    deleteCustomer: deleteMutation.mutate,
    isCreating:     createMutation.isPending,
    isUpdating:     updateMutation.isPending,
    isDeleting:     deleteMutation.isPending,
  };
};