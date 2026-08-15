import { useRouter } from 'next/navigation';
import { CustomerFormValues } from '../schemas/customer.schema';

const getUserKey = () =>
  typeof window !== 'undefined'
    ? localStorage.getItem('userId') ?? 'guest'
    : 'guest';

const rowOrderKey = () => `crm_row_order_customers_${getUserKey()}`;

const loadRowOrder = (records: CustomerFormValues[]): string[] => {
  try {
    const saved = localStorage.getItem(rowOrderKey());
    if (saved) {
      const parsed: string[] = JSON.parse(saved);
      const validIds = new Set(records.map((r) => r.empId));
      const filtered = parsed.filter((id) => validIds.has(id));
      const newIds   = records
        .filter((r) => !parsed.includes(r.empId))
        .map((r) => r.empId);
      return [...filtered, ...newIds];
    }
    return records.map((r) => r.empId);
  } catch {
    return records.map((r) => r.empId);
  }
};

export const useCustomerNavigation = (
  records: CustomerFormValues[],
  activeEmpId: string | null
) => {
  const router = useRouter();

  const orderedIds = loadRowOrder(records);
  const currentIndex = activeEmpId !== null ? orderedIds.indexOf(activeEmpId) : -1;

  const isFirstRecord = currentIndex <= 0;
  const isLastRecord  = currentIndex === -1 || currentIndex >= orderedIds.length - 1;

  const goToRecordAt = (index: number) => {
    if (index < 0 || index >= orderedIds.length) return;
    const targetId = orderedIds[index];
    router.push(`/customers/${targetId}`);
  };

  const goToFirstRecord = () => goToRecordAt(0);
  const goToLastRecord  = () => goToRecordAt(orderedIds.length - 1);
  const goToNextRecord  = () => goToRecordAt(currentIndex + 1);
  const goToPrevRecord  = () => goToRecordAt(currentIndex - 1);

  return {
    orderedIds,
    isFirstRecord,
    isLastRecord,
    goToFirstRecord,
    goToLastRecord,
    goToNextRecord,
    goToPrevRecord,
  };
};