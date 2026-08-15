export const customerQueryKeys = {
  all:    ()           => ['customers']               as const,
  lists:  ()           => ['customers', 'list']       as const,
  detail: (id: number) => ['customers', 'detail', id] as const,

  endDate: {
    all:    ()           => ['customers', 'endDate']               as const,
    lists:  ()           => ['customers', 'endDate', 'list']       as const,
    detail: (id: number) => ['customers', 'endDate', 'detail', id] as const,
  },

  documents: {
    all:    ()           => ['customers', 'documents']               as const,
    lists:  ()           => ['customers', 'documents', 'list']       as const,
    detail: (id: number) => ['customers', 'documents', 'detail', id] as const,
  },
};