import { useMutation, useQueryClient }   from '@tanstack/react-query';
import { endDateApi }                    from '../api/customersApi';
import { endDateListQueryOptions }       from '../queries/customerQueryOptions';
import { CustomerEndDateData, CustomerEndDateRecord } from '@/types';

interface CreateEndDatePayload {
  id:   number;
  data: CustomerEndDateData;
}

interface UpdateEndDatePayload {
  id:   number;
  data: CustomerEndDateData;
}

export const useEndDateMutations = () => {
  const queryClient  = useQueryClient();
  const listQueryKey = endDateListQueryOptions.queryKey;

  // ── Create ────────────────────────────────────────────────────────────
  const createMutation = useMutation({
    mutationFn: ({ id, data }: CreateEndDatePayload) =>
      endDateApi.create(id, data),

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });
      const previous = queryClient.getQueryData<CustomerEndDateRecord[]>(listQueryKey);
      queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, (old = []) => [
        ...old,
        { ...data, id },
      ]);
      return { previous };
    },

    onError: (_err, _data, context) => {
      if (context?.previous) {
        queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, context.previous);
      }
    },

    onSuccess: (created) => {
      queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, (old = []) =>
        old.map((r) => (r.id === created.id ? created : r))
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  // ── Update ────────────────────────────────────────────────────────────
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: UpdateEndDatePayload) =>
      endDateApi.update(id, data),

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });
      const previous = queryClient.getQueryData<CustomerEndDateRecord[]>(listQueryKey);
      queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, (old = []) =>
        old.map((r) => (r.id === id ? { ...data, id } : r))
      );
      return { previous };
    },

    onError: (_err, _data, context) => {
      if (context?.previous) {
        queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, context.previous);
      }
    },

    onSuccess: (updated) => {
      queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, (old = []) =>
        old.map((r) => (r.id === updated.id ? updated : r))
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  // ── Delete ────────────────────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: (id: number) => endDateApi.delete(id),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });
      const previous = queryClient.getQueryData<CustomerEndDateRecord[]>(listQueryKey);
      queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, (old = []) =>
        old.filter((r) => r.id !== id)
      );
      return { previous };
    },

    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData<CustomerEndDateRecord[]>(listQueryKey, context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  return {
    createEndDate: createMutation.mutate,
    updateEndDate: updateMutation.mutate,
    deleteEndDate: deleteMutation.mutate,
    isCreating:    createMutation.isPending,
    isUpdating:    updateMutation.isPending,
    isDeleting:    deleteMutation.isPending,
  };
};