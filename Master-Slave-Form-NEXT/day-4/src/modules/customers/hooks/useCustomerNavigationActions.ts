import { useRouter } from 'next/navigation';
import { useCustomerDetailStore } from '../stores/CustomerDetailStoreProvider';

// Navigation, backed by the store's empId/orderedIds instead of being
// passed down as props/state from the page.
export const useCustomerNavigationActions = () => {
  const router = useRouter();
  const empId = useCustomerDetailStore((s) => s.empId);
  const orderedIds = useCustomerDetailStore((s) => s.orderedIds);

  const currentIndex = orderedIds.indexOf(empId);
  const isFirstDisabled = currentIndex <= 0;
  const isLastDisabled = currentIndex === -1 || currentIndex >= orderedIds.length - 1;

  const goToIndex = (index: number) => {
    if (index < 0 || index >= orderedIds.length) return;
    router.push(`/customers/${orderedIds[index]}`);
  };

  return {
    goFirst: () => goToIndex(0),
    goPrev:  () => goToIndex(currentIndex - 1),
    goNext:  () => goToIndex(currentIndex + 1),
    goLast:  () => goToIndex(orderedIds.length - 1),
    isFirstDisabled,
    isPrevDisabled: isFirstDisabled,
    isNextDisabled: isLastDisabled,
    isLastDisabled,
  };
};