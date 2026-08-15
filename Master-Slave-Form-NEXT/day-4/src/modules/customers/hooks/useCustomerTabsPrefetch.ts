import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  educationHistoryQueryOptions,
  employmentHistoryQueryOptions,
  compensationQueryOptions,
} from '../queries/customerQueryOptions';
import { runWhenIdle } from '@/lib/utils/runWhenIdle';

// Summary tab's data is already loaded (it's the default active tab —
// CustomerTabContent mounts only the active tab, so nothing else has
// fetched yet). Once that's visible, quietly warm Personal/Employment/
// Compensation for the CURRENT customer in the background, so switching
// tabs is instant instead of showing a loading state.
export const useCustomerTabsPrefetch = (empId: string) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!empId) return;

    let cancelled = false;

    const prefetchTabs = async () => {
      if (cancelled) return;
      await queryClient.prefetchQuery(educationHistoryQueryOptions(empId));
      if (cancelled) return;
      await queryClient.prefetchQuery(employmentHistoryQueryOptions(empId));
      if (cancelled) return;
      await queryClient.prefetchQuery(compensationQueryOptions(empId));
    };

    runWhenIdle(() => {
      if (!cancelled) prefetchTabs();
    });

    return () => {
      cancelled = true;
    };
  }, [empId, queryClient]);
};