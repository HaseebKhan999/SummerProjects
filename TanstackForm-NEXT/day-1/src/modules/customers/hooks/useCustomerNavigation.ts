import { useRouter } from 'next/navigation';
import { Customer } from '@/types';

const getUserKey = () =>
  typeof window !== 'undefined'
    ? localStorage.getItem('userId') ?? 'guest'
    : 'guest';

const rowOrderKey = () => `crm_row_order_customers_${getUserKey()}`;

const loadRowOrder = (records: Customer[]): string[] => {
  try {
    const saved = localStorage.getItem(rowOrderKey());
    if (saved) {
      const parsed: string[] = JSON.parse(saved);
      const validIds = new Set(records.map((r) => String(r.id)));
      const filtered = parsed.filter((id) => validIds.has(id));
      const newIds   = records
        .filter((r) => !parsed.includes(String(r.id)))
        .map((r) => String(r.id));
      return [...filtered, ...newIds];
    }
    return records.map((r) => String(r.id));
  } catch {
    return records.map((r) => String(r.id));
  }
};

export const useCustomerNavigation = (records: Customer[], activeId: number | null) => {
  const router = useRouter();

  const orderedIds = loadRowOrder(records);
  const currentIndex = activeId !== null ? orderedIds.indexOf(String(activeId)) : -1;

  const isFirstRecord = currentIndex <= 0;
  const isLastRecord  = currentIndex === -1 || currentIndex >= orderedIds.length - 1;

  const goToRecordAt = (index: number) => {
    if (index < 0 || index >= orderedIds.length) return;
    const targetId = orderedIds[index];
    router.push(`/customers/create?id=${targetId}&mode=view`);
  };

  const goToFirstRecord = () => goToRecordAt(0);
  const goToLastRecord  = () => goToRecordAt(orderedIds.length - 1);
  const goToNextRecord  = () => goToRecordAt(currentIndex + 1);
  const goToPrevRecord  = () => goToRecordAt(currentIndex - 1);

  return {
    isFirstRecord,
    isLastRecord,
    goToFirstRecord,
    goToLastRecord,
    goToNextRecord,
    goToPrevRecord,
  };
};