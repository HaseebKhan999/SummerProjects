import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { customerDetailQueryOptions, customerAssignmentsQueryOptions } from '../queries/customerQueryOptions';
import { runWhenIdle } from '@/lib/utils/runWhenIdle';

const PREFETCH_WINDOW = 5;

// Once the current customer is displayed, quietly warm the cache for the
// next 3-5 customers in navigation order — and for EACH of them, warm
// both the customer record AND its Summary tab data (assignments), since
// that's what CustomerTable actually reads. Without prefetching the
// assignments too, the master record would appear instantly on
// navigation but the Summary table underneath it would still show a
// loading flash.
//
// Strictly sequential ("keep this synchronous"): customer N's detail,
// then customer N's assignments, then customer N+1's detail, and so on —
// never fired in parallel.
export const useCustomerRecordPrefetch = (empId: string, orderedIds: string[]) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (orderedIds.length === 0) return;

    let cancelled = false;

    const prefetchNext = async () => {
      const currentIndex = orderedIds.indexOf(empId);
      if (currentIndex === -1) return;

      const nextIds = orderedIds.slice(currentIndex + 1, currentIndex + 1 + PREFETCH_WINDOW);

      for (const nextEmpId of nextIds) {
        if (cancelled) return;
        await queryClient.prefetchQuery(customerDetailQueryOptions(nextEmpId));

        if (cancelled) return;
        await queryClient.prefetchQuery(customerAssignmentsQueryOptions(nextEmpId));
      }
    };

    runWhenIdle(() => {
      if (!cancelled) prefetchNext();
    });

    return () => {
      cancelled = true;
    };
  }, [empId, orderedIds, queryClient]);
};