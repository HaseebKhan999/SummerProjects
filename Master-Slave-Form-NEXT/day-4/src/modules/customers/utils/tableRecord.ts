import { CustomerListItem, TableId } from '@/types';

/** Adapter shape so CustomerListItem satisfies the generic table
 * components' `{ id: TableId }` requirement. Since this table shows one
 * customer's multiple assignment rows (master-slave), `empId` repeats
 * across rows — `positionId` is the actual unique row identifier. */
export interface CustomerTableRecord extends CustomerListItem {
  id: TableId;
}

export const toTableRecord = (assignment: CustomerListItem): CustomerTableRecord => ({
  ...assignment,
  id: assignment.positionId,
});

export const toTableRecords = (assignments: CustomerListItem[]): CustomerTableRecord[] =>
  assignments.map(toTableRecord);