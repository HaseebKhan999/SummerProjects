import { CustomerListItem } from '@/types';

export const mockCustomerAssignments: CustomerListItem[] = [
  // Porter Alan (1100)
  { empId: '1100', personId: '1100', employeeName: 'Porter Alan',      employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Regional Manager',      positionId: 'POS-001' },
  { empId: '1100', personId: '1100', employeeName: 'Porter Alan',      employeeStatus: 'Active',   organizationCode: 'B', organizationName: 'Branch Office',    role: 'Branch Supervisor',     positionId: 'POS-014' },
  { empId: '1100', personId: '1100', employeeName: 'Porter Alan',      employeeStatus: 'Inactive', organizationCode: 'H', organizationName: 'Head Office - Prior Role', role: 'Trainee',        positionId: 'POS-022' },

  // Bennett Clara (1101)
  { empId: '1101', personId: '1101', employeeName: 'Bennett Clara',    employeeStatus: 'Active',   organizationCode: 'B', organizationName: 'Branch Office',    role: 'Marketing Associate',   positionId: 'POS-031' },
  { empId: '1101', personId: '1101', employeeName: 'Bennett Clara',    employeeStatus: 'Inactive', organizationCode: 'R', organizationName: 'Regional Office',  role: 'Marketing Intern',      positionId: 'POS-018' },

  // Hughes Marcus (1102)
  { empId: '1102', personId: '1102', employeeName: 'Hughes Marcus',    employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Electrical Engineer',   positionId: 'POS-045' },

  // Ahmed Sara (1103)
  { empId: '1103', personId: '1103', employeeName: 'Ahmed Sara',       employeeStatus: 'Active',   organizationCode: 'W', organizationName: 'Warehouse',        role: 'Logistics Coordinator', positionId: 'POS-052' },
  { empId: '1103', personId: '1103', employeeName: 'Ahmed Sara',       employeeStatus: 'Active',   organizationCode: 'B', organizationName: 'Branch Office',    role: 'Inventory Analyst',     positionId: 'POS-058' },

  // Farooq Bilal (1104)
  { empId: '1104', personId: '1104', employeeName: 'Farooq Bilal',     employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Finance Officer',       positionId: 'POS-063' },
  { empId: '1104', personId: '1104', employeeName: 'Farooq Bilal',     employeeStatus: 'Inactive', organizationCode: 'B', organizationName: 'Branch Office',    role: 'Accounts Assistant',    positionId: 'POS-011' },

  // Whitfield Nora (1105)
  { empId: '1105', personId: '1105', employeeName: 'Whitfield Nora',   employeeStatus: 'Active',   organizationCode: 'B', organizationName: 'Branch Office',    role: 'HR Coordinator',        positionId: 'POS-071' },

  // Malik Usman (1106)
  { empId: '1106', personId: '1106', employeeName: 'Malik Usman',      employeeStatus: 'Active',   organizationCode: 'R', organizationName: 'Regional Office',  role: 'Sales Manager',         positionId: 'POS-078' },
  { empId: '1106', personId: '1106', employeeName: 'Malik Usman',      employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Sales Trainee',         positionId: 'POS-006' },
  { empId: '1106', personId: '1106', employeeName: 'Malik Usman',      employeeStatus: 'Inactive', organizationCode: 'B', organizationName: 'Branch Office',    role: 'Intern',                positionId: 'POS-002' },

  // Ortega Daniela (1107)
  { empId: '1107', personId: '1107', employeeName: 'Ortega Daniela',   employeeStatus: 'Active',   organizationCode: 'W', organizationName: 'Warehouse',        role: 'Warehouse Supervisor',  positionId: 'POS-084' },

  // Zafar Ayesha (1108)
  { empId: '1108', personId: '1108', employeeName: 'Zafar Ayesha',     employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Legal Advisor',         positionId: 'POS-090' },
  { empId: '1108', personId: '1108', employeeName: 'Zafar Ayesha',     employeeStatus: 'Inactive', organizationCode: 'R', organizationName: 'Regional Office',  role: 'Legal Associate',       positionId: 'POS-057' },

  // Sinclair Ethan (1109)
  { empId: '1109', personId: '1109', employeeName: 'Sinclair Ethan',   employeeStatus: 'Active',   organizationCode: 'B', organizationName: 'Branch Office',    role: 'Customer Service Lead', positionId: 'POS-095' },

  // Rehman Hamza (1110)
  { empId: '1110', personId: '1110', employeeName: 'Rehman Hamza',     employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'IT Administrator',      positionId: 'POS-101' },
  { empId: '1110', personId: '1110', employeeName: 'Rehman Hamza',     employeeStatus: 'Active',   organizationCode: 'W', organizationName: 'Warehouse',        role: 'Systems Support',       positionId: 'POS-067' },

  // Novak Elena (1111)
  { empId: '1111', personId: '1111', employeeName: 'Novak Elena',      employeeStatus: 'Active',   organizationCode: 'R', organizationName: 'Regional Office',  role: 'Operations Analyst',    positionId: 'POS-108' },

  // Qureshi Fahad (1112)
  { empId: '1112', personId: '1112', employeeName: 'Qureshi Fahad',    employeeStatus: 'Active',   organizationCode: 'W', organizationName: 'Warehouse',        role: 'Procurement Officer',   positionId: 'POS-114' },
  { empId: '1112', personId: '1112', employeeName: 'Qureshi Fahad',    employeeStatus: 'Inactive', organizationCode: 'H', organizationName: 'Head Office',      role: 'Procurement Intern',    positionId: 'POS-073' },

  // Brennan Sophie (1113)
  { empId: '1113', personId: '1113', employeeName: 'Brennan Sophie',   employeeStatus: 'Active',   organizationCode: 'B', organizationName: 'Branch Office',    role: 'Branch Teller',         positionId: 'POS-120' },

  // Chaudhry Ali (1114)
  { empId: '1114', personId: '1114', employeeName: 'Chaudhry Ali',     employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Compliance Officer',    positionId: 'POS-126' },
  { empId: '1114', personId: '1114', employeeName: 'Chaudhry Ali',     employeeStatus: 'Active',   organizationCode: 'R', organizationName: 'Regional Office',  role: 'Audit Associate',       positionId: 'POS-082' },

  // Delacroix Marie (1115)
  { empId: '1115', personId: '1115', employeeName: 'Delacroix Marie',  employeeStatus: 'Active',   organizationCode: 'R', organizationName: 'Regional Office',  role: 'Regional Coordinator',  positionId: 'POS-132' },

  // Siddiqui Zain (1116)
  { empId: '1116', personId: '1116', employeeName: 'Siddiqui Zain',    employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Product Manager',       positionId: 'POS-138' },
  { empId: '1116', personId: '1116', employeeName: 'Siddiqui Zain',    employeeStatus: 'Inactive', organizationCode: 'B', organizationName: 'Branch Office',    role: 'Associate PM',          positionId: 'POS-096' },

  // Harrington Kate (1117)
  { empId: '1117', personId: '1117', employeeName: 'Harrington Kate',  employeeStatus: 'Active',   organizationCode: 'W', organizationName: 'Warehouse',        role: 'Quality Inspector',     positionId: 'POS-144' },

  // Nawaz Imran (1118)
  { empId: '1118', personId: '1118', employeeName: 'Nawaz Imran',      employeeStatus: 'Active',   organizationCode: 'B', organizationName: 'Branch Office',    role: 'Loan Officer',          positionId: 'POS-150' },
  { empId: '1118', personId: '1118', employeeName: 'Nawaz Imran',      employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Credit Analyst',        positionId: 'POS-109' },

  // Fitzgerald Ryan (1119)
  { empId: '1119', personId: '1119', employeeName: 'Fitzgerald Ryan',  employeeStatus: 'Active',   organizationCode: 'H', organizationName: 'Head Office',      role: 'Business Analyst',      positionId: 'POS-156' },
];