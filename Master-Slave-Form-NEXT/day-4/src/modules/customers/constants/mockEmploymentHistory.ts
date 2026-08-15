import type { EmploymentRecord } from '../schemas/employment.schema';

export const mockEmploymentHistoryByEmpId: Record<string, EmploymentRecord[]> = {
  '1100': [
    {
      id: 'emp-1100-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1100-1-1', order: '1.1', level: 'Position', title: 'Regional Manager',
          children: [{ id: 'emp-1100-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Jan 2023 - Present' }],
        },
      ],
    },
    {
      id: 'emp-1100-2', order: '2', level: 'Organization', title: 'Branch Office',
      children: [
        {
          id: 'emp-1100-2-1', order: '2.1', level: 'Position', title: 'Branch Supervisor',
          children: [{ id: 'emp-1100-2-1-1', order: '2.1.1', level: 'Assignment Period', title: 'Jun 2020 - Dec 2022' }],
        },
      ],
    },
  ],

  '1101': [
    {
      id: 'emp-1101-1', order: '1', level: 'Organization', title: 'Branch Office',
      children: [
        {
          id: 'emp-1101-1-1', order: '1.1', level: 'Position', title: 'Marketing Associate',
          children: [{ id: 'emp-1101-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Mar 2022 - Present' }],
        },
      ],
    },
  ],

  '1102': [
    {
      id: 'emp-1102-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1102-1-1', order: '1.1', level: 'Position', title: 'Electrical Engineer',
          children: [{ id: 'emp-1102-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Sep 2019 - Present' }],
        },
      ],
    },
  ],

  '1103': [
    {
      id: 'emp-1103-1', order: '1', level: 'Organization', title: 'Warehouse',
      children: [
        {
          id: 'emp-1103-1-1', order: '1.1', level: 'Position', title: 'Logistics Coordinator',
          children: [{ id: 'emp-1103-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Feb 2021 - Present' }],
        },
      ],
    },
  ],

  '1104': [
    {
      id: 'emp-1104-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1104-1-1', order: '1.1', level: 'Position', title: 'Finance Officer',
          children: [{ id: 'emp-1104-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Apr 2021 - Present' }],
        },
      ],
    },
  ],

  '1105': [
    {
      id: 'emp-1105-1', order: '1', level: 'Organization', title: 'Branch Office',
      children: [
        {
          id: 'emp-1105-1-1', order: '1.1', level: 'Position', title: 'HR Coordinator',
          children: [{ id: 'emp-1105-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Aug 2022 - Present' }],
        },
      ],
    },
  ],

  '1106': [
    {
      id: 'emp-1106-1', order: '1', level: 'Organization', title: 'Regional Office',
      children: [
        {
          id: 'emp-1106-1-1', order: '1.1', level: 'Position', title: 'Sales Manager',
          children: [{ id: 'emp-1106-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Jan 2020 - Present' }],
        },
      ],
    },
    {
      id: 'emp-1106-2', order: '2', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1106-2-1', order: '2.1', level: 'Position', title: 'Sales Trainee',
          children: [{ id: 'emp-1106-2-1-1', order: '2.1.1', level: 'Assignment Period', title: 'Jul 2018 - Dec 2019' }],
        },
      ],
    },
  ],

  '1107': [
    {
      id: 'emp-1107-1', order: '1', level: 'Organization', title: 'Warehouse',
      children: [
        {
          id: 'emp-1107-1-1', order: '1.1', level: 'Position', title: 'Warehouse Supervisor',
          children: [{ id: 'emp-1107-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Oct 2019 - Present' }],
        },
      ],
    },
  ],

  '1108': [
    {
      id: 'emp-1108-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1108-1-1', order: '1.1', level: 'Position', title: 'Legal Advisor',
          children: [{ id: 'emp-1108-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'May 2021 - Present' }],
        },
      ],
    },
  ],

  '1109': [
    {
      id: 'emp-1109-1', order: '1', level: 'Organization', title: 'Branch Office',
      children: [
        {
          id: 'emp-1109-1-1', order: '1.1', level: 'Position', title: 'Customer Service Lead',
          children: [{ id: 'emp-1109-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Nov 2023 - Present' }],
        },
      ],
    },
  ],

  '1110': [
    {
      id: 'emp-1110-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1110-1-1', order: '1.1', level: 'Position', title: 'IT Administrator',
          children: [{ id: 'emp-1110-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Mar 2020 - Present' }],
        },
      ],
    },
  ],

  '1111': [
    {
      id: 'emp-1111-1', order: '1', level: 'Organization', title: 'Regional Office',
      children: [
        {
          id: 'emp-1111-1-1', order: '1.1', level: 'Position', title: 'Operations Analyst',
          children: [{ id: 'emp-1111-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Sep 2022 - Present' }],
        },
      ],
    },
  ],

  '1112': [
    {
      id: 'emp-1112-1', order: '1', level: 'Organization', title: 'Warehouse',
      children: [
        {
          id: 'emp-1112-1-1', order: '1.1', level: 'Position', title: 'Procurement Officer',
          children: [{ id: 'emp-1112-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Jun 2019 - Present' }],
        },
      ],
    },
  ],

  '1113': [
    {
      id: 'emp-1113-1', order: '1', level: 'Organization', title: 'Branch Office',
      children: [
        {
          id: 'emp-1113-1-1', order: '1.1', level: 'Position', title: 'Branch Teller',
          children: [{ id: 'emp-1113-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Feb 2023 - Present' }],
        },
      ],
    },
  ],

  '1114': [
    {
      id: 'emp-1114-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1114-1-1', order: '1.1', level: 'Position', title: 'Compliance Officer',
          children: [{ id: 'emp-1114-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Jan 2018 - Present' }],
        },
      ],
    },
  ],

  '1115': [
    {
      id: 'emp-1115-1', order: '1', level: 'Organization', title: 'Regional Office',
      children: [
        {
          id: 'emp-1115-1-1', order: '1.1', level: 'Position', title: 'Regional Coordinator',
          children: [{ id: 'emp-1115-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Jul 2020 - Present' }],
        },
      ],
    },
  ],

  '1116': [
    {
      id: 'emp-1116-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1116-1-1', order: '1.1', level: 'Position', title: 'Product Manager',
          children: [{ id: 'emp-1116-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Apr 2019 - Present' }],
        },
      ],
    },
  ],

  '1117': [
    {
      id: 'emp-1117-1', order: '1', level: 'Organization', title: 'Warehouse',
      children: [
        {
          id: 'emp-1117-1-1', order: '1.1', level: 'Position', title: 'Quality Inspector',
          children: [{ id: 'emp-1117-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Dec 2021 - Present' }],
        },
      ],
    },
  ],

  '1118': [
    {
      id: 'emp-1118-1', order: '1', level: 'Organization', title: 'Branch Office',
      children: [
        {
          id: 'emp-1118-1-1', order: '1.1', level: 'Position', title: 'Loan Officer',
          children: [{ id: 'emp-1118-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Oct 2020 - Present' }],
        },
      ],
    },
  ],

  '1119': [
    {
      id: 'emp-1119-1', order: '1', level: 'Organization', title: 'Head Office',
      children: [
        {
          id: 'emp-1119-1-1', order: '1.1', level: 'Position', title: 'Business Analyst',
          children: [{ id: 'emp-1119-1-1-1', order: '1.1.1', level: 'Assignment Period', title: 'Jun 2022 - Present' }],
        },
      ],
    },
  ],
};