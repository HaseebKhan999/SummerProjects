import { useMutation, useQueryClient } from '@tanstack/react-query';
import { documentsApi }      from '../api/customersApi';
import { customerQueryKeys } from '../queries/customerQueryKeys';
import { DocumentRecord }    from '@/types';

export const useDocumentMutations = () => {
  const queryClient = useQueryClient();
  const listQueryKey = customerQueryKeys.documents.lists();

  const saveMutation = useMutation({
    mutationFn: ({ id, docs }: { id: number; docs: DocumentRecord[] }) =>
      documentsApi.saveForCustomer(id, docs),

    onMutate: async ({ id, docs }) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });
      const previous = queryClient.getQueryData<DocumentRecord[]>(listQueryKey);

      queryClient.setQueryData<DocumentRecord[]>(listQueryKey, (old = []) => [
        ...old.filter((r) => r.id !== id),
        ...docs,
      ]);

      return { previous };
    },

    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData<DocumentRecord[]>(listQueryKey, context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => documentsApi.deleteForCustomer(id),

    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: listQueryKey });
      const previous = queryClient.getQueryData<DocumentRecord[]>(listQueryKey);

      queryClient.setQueryData<DocumentRecord[]>(listQueryKey, (old = []) =>
        old.filter((r) => r.id !== id)
      );

      return { previous };
    },

    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData<DocumentRecord[]>(listQueryKey, context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: listQueryKey });
    },
  });

  return {
    saveDocuments:   saveMutation.mutate,
    deleteDocuments: deleteMutation.mutate,
    isSaving:        saveMutation.isPending,
    isDeleting:      deleteMutation.isPending,
  };
};