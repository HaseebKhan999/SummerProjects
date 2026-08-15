import { useQuery, useQueryClient } from '@tanstack/react-query';
import { documentsListQueryOptions, documentsDetailQueryOptions } from '../queries/customerQueryOptions';
import { DocumentRecord } from '@/types';

export const useDocumentsQuery = () => {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    isFetching,
    error,
  } = useQuery(documentsListQueryOptions);

  const getDocumentsFromCache = (id: number): DocumentRecord[] => {
    const list = queryClient.getQueryData<DocumentRecord[]>(
      documentsListQueryOptions.queryKey
    );
    const fromList = list?.filter((r) => r.id === id);
    if (fromList && fromList.length > 0) return fromList;

    return queryClient.getQueryData<DocumentRecord[]>(
      documentsDetailQueryOptions(id).queryKey
    ) ?? [];
  };

  const prefetchDocuments = (id: number) =>
    queryClient.prefetchQuery(documentsDetailQueryOptions(id));

  return {
    documentRecords: data ?? [],
    isLoading,
    isError,
    isFetching,
    error,
    getDocumentsFromCache,
    prefetchDocuments,
  };
};