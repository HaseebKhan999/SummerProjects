import { DropdownOption } from '@/types';

// Kept for the Summary table's Org Code column filter (unchanged).
export const ORGANIZATION_CODE_OPTIONS: DropdownOption[] = [
  { value: 'H', label: 'H - Head Office' },
  { value: 'B', label: 'B - Branch Office' },
];

interface OrganizationOption extends DropdownOption {
  code: string;
}

// Used by the assignment form's Organization Name dropdown. `code` is
// looked up on submit to populate the table's organizationCode field.
export const ORGANIZATION_NAME_OPTIONS: OrganizationOption[] = [
  { value: 'Head Office', label: 'Head Office', code: 'H' },
  { value: 'Branch Office', label: 'Branch Office', code: 'B' },
  { value: 'Regional Office', label: 'Regional Office', code: 'R' },
  { value: 'Warehouse', label: 'Warehouse', code: 'W' },
];

export const getOrganizationCode = (organizationName: string): string =>
  ORGANIZATION_NAME_OPTIONS.find((opt) => opt.value === organizationName)?.code ?? '';

export const EMPLOYEE_STATUS_OPTIONS: DropdownOption[] = [
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
];