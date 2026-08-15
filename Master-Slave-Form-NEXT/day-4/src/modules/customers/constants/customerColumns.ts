import { ColumnDef } from '@tanstack/react-table';
import { CustomerTableRecord } from '../utils/tableRecord';
import { ORGANIZATION_CODE_OPTIONS } from './index';

export const customerColumns: ColumnDef<CustomerTableRecord>[] = [
  { id: 'empId', accessorKey: 'empId', header: 'Emp ID', filterFn: 'includesString', meta: { filterType: 'text' } },
  { id: 'personId', accessorKey: 'personId', header: 'Person ID', filterFn: 'includesString', meta: { filterType: 'text' } },
  { id: 'employeeName', accessorKey: 'employeeName', header: 'Employee Name', filterFn: 'includesString', meta: { filterType: 'text' } },
  { id: 'employeeStatus', accessorKey: 'employeeStatus', header: 'Status', filterFn: 'includesString', meta: { filterType: 'text' } },
  { id: 'organizationCode', accessorKey: 'organizationCode', header: 'Org Code', filterFn: 'equalsString', meta: { filterType: 'select', options: ORGANIZATION_CODE_OPTIONS } },
  { id: 'organizationName', accessorKey: 'organizationName', header: 'Organization Name', filterFn: 'includesString', meta: { filterType: 'text' } },
  { id: 'role', accessorKey: 'role', header: 'Role', filterFn: 'includesString', meta: { filterType: 'text' } },
  { id: 'positionId', accessorKey: 'positionId', header: 'Position ID', filterFn: 'includesString', meta: { filterType: 'text' } },
];