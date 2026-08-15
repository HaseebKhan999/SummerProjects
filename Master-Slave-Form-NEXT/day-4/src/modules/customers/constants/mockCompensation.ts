import type { Compensation } from '../schemas/compensation.schema';

export const mockCompensationByEmpId: Record<string, Compensation> = {
  '1100': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1100-1', label: 'Base Salary', amount: 150000 },
      { id: 'earn-1100-2', label: 'Housing Allowance', amount: 30000 },
      { id: 'earn-1100-3', label: 'Transport Allowance', amount: 10000 },
    ],
    deductions: [
      { id: 'ded-1100-1', label: 'Income Tax', amount: 15000 },
      { id: 'ded-1100-2', label: 'Provident Fund', amount: 8000 },
    ],
  },
  '1101': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1101-1', label: 'Base Salary', amount: 95000 },
      { id: 'earn-1101-2', label: 'Transport Allowance', amount: 8000 },
    ],
    deductions: [
      { id: 'ded-1101-1', label: 'Income Tax', amount: 6000 },
      { id: 'ded-1101-2', label: 'Provident Fund', amount: 4000 },
    ],
  },
  '1102': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1102-1', label: 'Base Salary', amount: 120000 },
      { id: 'earn-1102-2', label: 'Housing Allowance', amount: 25000 },
    ],
    deductions: [
      { id: 'ded-1102-1', label: 'Income Tax', amount: 11000 },
      { id: 'ded-1102-2', label: 'Provident Fund', amount: 6000 },
    ],
  },
  '1103': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1103-1', label: 'Base Salary', amount: 88000 },
      { id: 'earn-1103-2', label: 'Transport Allowance', amount: 7000 },
    ],
    deductions: [
      { id: 'ded-1103-1', label: 'Income Tax', amount: 5000 },
      { id: 'ded-1103-2', label: 'Provident Fund', amount: 3500 },
    ],
  },
  '1104': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1104-1', label: 'Base Salary', amount: 132000 },
      { id: 'earn-1104-2', label: 'Housing Allowance', amount: 22000 },
    ],
    deductions: [
      { id: 'ded-1104-1', label: 'Income Tax', amount: 12000 },
      { id: 'ded-1104-2', label: 'Provident Fund', amount: 6600 },
    ],
  },
  '1105': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1105-1', label: 'Base Salary', amount: 98000 },
      { id: 'earn-1105-2', label: 'Transport Allowance', amount: 6000 },
    ],
    deductions: [
      { id: 'ded-1105-1', label: 'Income Tax', amount: 6200 },
      { id: 'ded-1105-2', label: 'Provident Fund', amount: 4200 },
    ],
  },
  '1106': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1106-1', label: 'Base Salary', amount: 145000 },
      { id: 'earn-1106-2', label: 'Housing Allowance', amount: 28000 },
      { id: 'earn-1106-3', label: 'Sales Incentive', amount: 20000 },
    ],
    deductions: [
      { id: 'ded-1106-1', label: 'Income Tax', amount: 14500 },
      { id: 'ded-1106-2', label: 'Provident Fund', amount: 7800 },
    ],
  },
  '1107': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1107-1', label: 'Base Salary', amount: 110000 },
      { id: 'earn-1107-2', label: 'Transport Allowance', amount: 9000 },
    ],
    deductions: [
      { id: 'ded-1107-1', label: 'Income Tax', amount: 9500 },
      { id: 'ded-1107-2', label: 'Provident Fund', amount: 5500 },
    ],
  },
  '1108': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1108-1', label: 'Base Salary', amount: 138000 },
      { id: 'earn-1108-2', label: 'Housing Allowance', amount: 26000 },
    ],
    deductions: [
      { id: 'ded-1108-1', label: 'Income Tax', amount: 13200 },
      { id: 'ded-1108-2', label: 'Provident Fund', amount: 6900 },
    ],
  },
  '1109': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1109-1', label: 'Base Salary', amount: 92000 },
      { id: 'earn-1109-2', label: 'Transport Allowance', amount: 7500 },
    ],
    deductions: [
      { id: 'ded-1109-1', label: 'Income Tax', amount: 5800 },
      { id: 'ded-1109-2', label: 'Provident Fund', amount: 4000 },
    ],
  },
  '1110': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1110-1', label: 'Base Salary', amount: 125000 },
      { id: 'earn-1110-2', label: 'Housing Allowance', amount: 21000 },
    ],
    deductions: [
      { id: 'ded-1110-1', label: 'Income Tax', amount: 11400 },
      { id: 'ded-1110-2', label: 'Provident Fund', amount: 6250 },
    ],
  },
  '1111': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1111-1', label: 'Base Salary', amount: 104000 },
      { id: 'earn-1111-2', label: 'Transport Allowance', amount: 8500 },
    ],
    deductions: [
      { id: 'ded-1111-1', label: 'Income Tax', amount: 7200 },
      { id: 'ded-1111-2', label: 'Provident Fund', amount: 5200 },
    ],
  },
  '1112': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1112-1', label: 'Base Salary', amount: 108000 },
      { id: 'earn-1112-2', label: 'Housing Allowance', amount: 19000 },
    ],
    deductions: [
      { id: 'ded-1112-1', label: 'Income Tax', amount: 8600 },
      { id: 'ded-1112-2', label: 'Provident Fund', amount: 5400 },
    ],
  },
  '1113': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1113-1', label: 'Base Salary', amount: 85000 },
      { id: 'earn-1113-2', label: 'Transport Allowance', amount: 6000 },
    ],
    deductions: [
      { id: 'ded-1113-1', label: 'Income Tax', amount: 4900 },
      { id: 'ded-1113-2', label: 'Provident Fund', amount: 3400 },
    ],
  },
  '1114': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1114-1', label: 'Base Salary', amount: 142000 },
      { id: 'earn-1114-2', label: 'Housing Allowance', amount: 27000 },
    ],
    deductions: [
      { id: 'ded-1114-1', label: 'Income Tax', amount: 13900 },
      { id: 'ded-1114-2', label: 'Provident Fund', amount: 7100 },
    ],
  },
  '1115': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1115-1', label: 'Base Salary', amount: 118000 },
      { id: 'earn-1115-2', label: 'Housing Allowance', amount: 20000 },
    ],
    deductions: [
      { id: 'ded-1115-1', label: 'Income Tax', amount: 10500 },
      { id: 'ded-1115-2', label: 'Provident Fund', amount: 5900 },
    ],
  },
  '1116': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1116-1', label: 'Base Salary', amount: 136000 },
      { id: 'earn-1116-2', label: 'Housing Allowance', amount: 24000 },
    ],
    deductions: [
      { id: 'ded-1116-1', label: 'Income Tax', amount: 12800 },
      { id: 'ded-1116-2', label: 'Provident Fund', amount: 6800 },
    ],
  },
  '1117': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1117-1', label: 'Base Salary', amount: 96000 },
      { id: 'earn-1117-2', label: 'Transport Allowance', amount: 7000 },
    ],
    deductions: [
      { id: 'ded-1117-1', label: 'Income Tax', amount: 6300 },
      { id: 'ded-1117-2', label: 'Provident Fund', amount: 4300 },
    ],
  },
  '1118': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1118-1', label: 'Base Salary', amount: 112000 },
      { id: 'earn-1118-2', label: 'Housing Allowance', amount: 18000 },
    ],
    deductions: [
      { id: 'ded-1118-1', label: 'Income Tax', amount: 9200 },
      { id: 'ded-1118-2', label: 'Provident Fund', amount: 5600 },
    ],
  },
  '1119': {
    payPeriod: 'July 2026', currency: 'Rs. ',
    earnings: [
      { id: 'earn-1119-1', label: 'Base Salary', amount: 128000 },
      { id: 'earn-1119-2', label: 'Housing Allowance', amount: 23000 },
    ],
    deductions: [
      { id: 'ded-1119-1', label: 'Income Tax', amount: 11800 },
      { id: 'ded-1119-2', label: 'Provident Fund', amount: 6400 },
    ],
  },
};