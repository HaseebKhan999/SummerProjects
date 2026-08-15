import { CustomerListItem } from '@/types';
import { mockCustomerAssignments } from '../constants/mockCustomerList';
import { mockCustomers } from '../constants/mockCustomers';
import { mockEducationHistoryByEmpId } from '../constants/mockEducationHistory';
import { mockEmploymentHistoryByEmpId } from '../constants/mockEmploymentHistory';
import { mockCompensationByEmpId } from '../constants/mockCompensation';
import { CustomerFormValues } from '../schemas/customer.schema';
import { EducationRecord } from '../schemas/education.schema';
import { EmploymentRecord } from '../schemas/employment.schema';
import { Compensation } from '../schemas/compensation.schema';

const delay = (ms: number = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const customersApi = {
  // --- Master customer record ---

  getCustomerList: async (): Promise<CustomerFormValues[]> => {
    await delay();
    return mockCustomers;
  },

  getCustomerByEmpId: async (empId: string): Promise<CustomerFormValues | undefined> => {
    await delay();
    return mockCustomers.find((c) => c.empId === empId);
  },

  // --- Assignment rows (Summary tab) ---

  getAll: async (): Promise<CustomerListItem[]> => {
    await delay();
    return mockCustomerAssignments;
  },

  getById: async (positionId: string): Promise<CustomerListItem | undefined> => {
    await delay();
    return mockCustomerAssignments.find((c) => c.positionId === positionId);
  },

  getByEmpId: async (empId: string): Promise<CustomerListItem[]> => {
    await delay();
    return mockCustomerAssignments.filter((c) => c.empId === empId);
  },

  // --- Personal tab (Education) ---

  getEducationHistory: async (empId: string): Promise<EducationRecord[]> => {
    await delay();
    return mockEducationHistoryByEmpId[empId] ?? [];
  },

  // --- Employment tab ---

  getEmploymentHistory: async (empId: string): Promise<EmploymentRecord[]> => {
    await delay();
    return mockEmploymentHistoryByEmpId[empId] ?? [];
  },

  // --- Compensation tab ---

  getCompensation: async (empId: string): Promise<Compensation | null> => {
    await delay();
    return mockCompensationByEmpId[empId] ?? null;
  },
};