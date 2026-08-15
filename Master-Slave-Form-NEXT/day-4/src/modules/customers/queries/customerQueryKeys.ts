export const customerQueryKeys = {
  all:    ()           => ['customers']               as const,
  lists:  ()           => ['customers', 'list']       as const,
  detail: (id: string) => ['customers', 'detail', id] as const,

  assignments:  { byEmpId: (empId: string) => ['customers', 'assignments', empId]  as const },
  education:    { byEmpId: (empId: string) => ['customers', 'education', empId]    as const },
  employment:   { byEmpId: (empId: string) => ['customers', 'employment', empId]   as const },
  compensation: { byEmpId: (empId: string) => ['customers', 'compensation', empId] as const },
};