import { FieldConfig } from '@/types';
import { ORGANIZATION_NAME_OPTIONS, EMPLOYEE_STATUS_OPTIONS } from './index';

export const personalInfoFields: FieldConfig[] = [
  { name: 'empId', label: 'Emp ID', readOnly: true },
  { name: 'personId', label: 'Person ID', readOnly: true },
  { name: 'employeeName', label: 'Employee Name', readOnly: true },
  {
    name: 'employeeStatus',
    label: 'Employee Status',
    type: 'select',
    options: EMPLOYEE_STATUS_OPTIONS,
    required: true,
  },

  { name: 'ssn', label: 'SSN', readOnly: true },
  {
    name: 'organizationName',
    label: 'Organization Name',
    type: 'select',
    options: ORGANIZATION_NAME_OPTIONS,
    required: true,
  },
  { name: 'role', label: 'Role', required: true },
  { name: 'positionId', label: 'Position ID', required: true },
];