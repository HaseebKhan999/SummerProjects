'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';

interface QueryProviderProps {
  children: ReactNode;
}

const QueryProvider = ({ children }: QueryProviderProps) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime:            1000 * 60 * 5,  // 5 min  — cache-first window
            gcTime:               1000 * 60 * 10, // 10 min — keep in memory
            retry:                1,
            refetchOnMount:       'always',        // check staleness on every mount
            refetchOnWindowFocus: false,           // no surprise refetches
            refetchOnReconnect:   true,            // sync after network drop
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

export default QueryProvider;