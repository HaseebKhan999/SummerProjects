import { z } from 'zod';
import { CustomerListItem } from '@/types';

export const customerFormSchema = z.object({
  empId: z.string(),
  personId: z.string().min(1, 'Person ID is required'),
  employeeName: z.string().min(1, 'Employee Name is required'),
  ssn: z.string(),
  organizationCode: z.string().min(1, 'Organization Code is required'),
});

export type CustomerFormValues = z.infer<typeof customerFormSchema>;

export const customerAssignmentFormSchema = z.object({
  empId: z.string(),
  personId: z.string(),
  employeeName: z.string(),
  ssn: z.string(),
  employeeStatus: z.string().min(1, 'Employee Status is required'),
  organizationName: z.string().min(1, 'Organization Name is required'),
  role: z.string().min(1, 'Role is required'),
  positionId: z.string().min(1, 'Position ID is required'),
});

export type CustomerAssignmentFormValues = z.infer<typeof customerAssignmentFormSchema>;

// 'add' mode: locked fields from the customer, assignment fields blank.
export const buildAssignmentDefaults = (
  customer: CustomerFormValues
): CustomerAssignmentFormValues => ({
  empId: customer.empId,
  personId: customer.personId,
  employeeName: customer.employeeName,
  ssn: customer.ssn,
  employeeStatus: '',
  organizationName: '',
  role: '',
  positionId: '',
});

// 'view'/'edit' mode: locked fields still from the customer (never from
// the row — they're constant per customer), assignment fields from the
// row being viewed/edited.
export const assignmentToFormValues = (
  record: CustomerListItem,
  customer: CustomerFormValues
): CustomerAssignmentFormValues => ({
  empId: customer.empId,
  personId: customer.personId,
  employeeName: customer.employeeName,
  ssn: customer.ssn,
  employeeStatus: record.employeeStatus,
  organizationName: record.organizationName,
  role: record.role,
  positionId: record.positionId,
});