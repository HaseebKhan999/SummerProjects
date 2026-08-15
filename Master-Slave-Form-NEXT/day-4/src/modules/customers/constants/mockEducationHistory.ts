import type { EducationRecord } from '../schemas/education.schema';

export const mockEducationHistoryByEmpId: Record<string, EducationRecord[]> = {
  '1100': [
    {
      id: 'edu-1100-1', order: '1', level: 'Institution', title: 'NUST SEECS',
      children: [
        {
          id: 'edu-1100-1-1', order: '1.1', level: 'Qualification', title: 'BS Computer Science (2024 - Present)',
          children: [{ id: 'edu-1100-1-1-1', order: '1.1.1', level: 'Major', title: 'Computer Science' }],
        },
      ],
    },
    {
      id: 'edu-1100-2', order: '2', level: 'Institution', title: 'Punjab Board',
      children: [
        {
          id: 'edu-1100-2-1', order: '2.1', level: 'Qualification', title: 'FSc Pre-Engineering (2022 - 2024)',
          children: [{ id: 'edu-1100-2-1-1', order: '2.1.1', level: 'Major', title: 'Pre-Engineering' }],
        },
      ],
    },
  ],

  '1101': [
    {
      id: 'edu-1101-1', order: '1', level: 'Institution', title: 'LUMS',
      children: [
        {
          id: 'edu-1101-1-1', order: '1.1', level: 'Qualification', title: 'BBA (2018 - 2022)',
          children: [{ id: 'edu-1101-1-1-1', order: '1.1.1', level: 'Major', title: 'Marketing' }],
        },
      ],
    },
  ],

  '1102': [
    {
      id: 'edu-1102-1', order: '1', level: 'Institution', title: 'UET Lahore',
      children: [
        {
          id: 'edu-1102-1-1', order: '1.1', level: 'Qualification', title: 'BSc Electrical Engineering (2015 - 2019)',
          children: [{ id: 'edu-1102-1-1-1', order: '1.1.1', level: 'Major', title: 'Electrical Engineering' }],
        },
      ],
    },
  ],

  '1103': [],

  '1104': [
    {
      id: 'edu-1104-1', order: '1', level: 'Institution', title: 'IBA Karachi',
      children: [
        {
          id: 'edu-1104-1-1', order: '1.1', level: 'Qualification', title: 'BBA Finance (2016 - 2020)',
          children: [{ id: 'edu-1104-1-1-1', order: '1.1.1', level: 'Major', title: 'Finance' }],
        },
      ],
    },
  ],

  '1105': [
    {
      id: 'edu-1105-1', order: '1', level: 'Institution', title: 'FC College Lahore',
      children: [
        {
          id: 'edu-1105-1-1', order: '1.1', level: 'Qualification', title: 'BSc Human Resource Management (2017 - 2021)',
          children: [{ id: 'edu-1105-1-1-1', order: '1.1.1', level: 'Major', title: 'Human Resource Management' }],
        },
      ],
    },
  ],

  '1106': [
    {
      id: 'edu-1106-1', order: '1', level: 'Institution', title: 'Punjab University',
      children: [
        {
          id: 'edu-1106-1-1', order: '1.1', level: 'Qualification', title: 'BCom (2014 - 2018)',
          children: [{ id: 'edu-1106-1-1-1', order: '1.1.1', level: 'Major', title: 'Commerce' }],
        },
      ],
    },
    {
      id: 'edu-1106-2', order: '2', level: 'Institution', title: 'Aitchison College',
      children: [
        {
          id: 'edu-1106-2-1', order: '2.1', level: 'Qualification', title: 'A Levels (2012 - 2014)',
          children: [{ id: 'edu-1106-2-1-1', order: '2.1.1', level: 'Major', title: 'Business Studies' }],
        },
      ],
    },
  ],

  '1107': [
    {
      id: 'edu-1107-1', order: '1', level: 'Institution', title: 'NED University',
      children: [
        {
          id: 'edu-1107-1-1', order: '1.1', level: 'Qualification', title: 'BE Industrial Engineering (2013 - 2017)',
          children: [{ id: 'edu-1107-1-1-1', order: '1.1.1', level: 'Major', title: 'Industrial Engineering' }],
        },
      ],
    },
  ],

  '1108': [
    {
      id: 'edu-1108-1', order: '1', level: 'Institution', title: 'Punjab University Law College',
      children: [
        {
          id: 'edu-1108-1-1', order: '1.1', level: 'Qualification', title: 'LLB (2015 - 2019)',
          children: [{ id: 'edu-1108-1-1-1', order: '1.1.1', level: 'Major', title: 'Law' }],
        },
      ],
    },
  ],

  '1109': [
    {
      id: 'edu-1109-1', order: '1', level: 'Institution', title: 'University of Karachi',
      children: [
        {
          id: 'edu-1109-1-1', order: '1.1', level: 'Qualification', title: 'BBA (2019 - 2023)',
          children: [{ id: 'edu-1109-1-1-1', order: '1.1.1', level: 'Major', title: 'Business Administration' }],
        },
      ],
    },
  ],

  '1110': [
    {
      id: 'edu-1110-1', order: '1', level: 'Institution', title: 'FAST-NUCES',
      children: [
        {
          id: 'edu-1110-1-1', order: '1.1', level: 'Qualification', title: 'BS Computer Science (2016 - 2020)',
          children: [{ id: 'edu-1110-1-1-1', order: '1.1.1', level: 'Major', title: 'Computer Science' }],
        },
      ],
    },
  ],

  '1111': [
    {
      id: 'edu-1111-1', order: '1', level: 'Institution', title: 'LSE',
      children: [
        {
          id: 'edu-1111-1-1', order: '1.1', level: 'Qualification', title: 'BSc Management (2015 - 2018)',
          children: [{ id: 'edu-1111-1-1-1', order: '1.1.1', level: 'Major', title: 'Management' }],
        },
      ],
    },
  ],

  '1112': [
    {
      id: 'edu-1112-1', order: '1', level: 'Institution', title: 'GIKI',
      children: [
        {
          id: 'edu-1112-1-1', order: '1.1', level: 'Qualification', title: 'BSc Supply Chain Management (2014 - 2018)',
          children: [{ id: 'edu-1112-1-1-1', order: '1.1.1', level: 'Major', title: 'Supply Chain Management' }],
        },
      ],
    },
  ],

  '1113': [
    {
      id: 'edu-1113-1', order: '1', level: 'Institution', title: 'Kinnaird College',
      children: [
        {
          id: 'edu-1113-1-1', order: '1.1', level: 'Qualification', title: 'BCom (2018 - 2022)',
          children: [{ id: 'edu-1113-1-1-1', order: '1.1.1', level: 'Major', title: 'Commerce' }],
        },
      ],
    },
  ],

  '1114': [
    {
      id: 'edu-1114-1', order: '1', level: 'Institution', title: 'LUMS',
      children: [
        {
          id: 'edu-1114-1-1', order: '1.1', level: 'Qualification', title: 'BSc Accounting & Finance (2013 - 2017)',
          children: [{ id: 'edu-1114-1-1-1', order: '1.1.1', level: 'Major', title: 'Accounting & Finance' }],
        },
      ],
    },
  ],

  '1115': [
    {
      id: 'edu-1115-1', order: '1', level: 'Institution', title: 'Sciences Po Paris',
      children: [
        {
          id: 'edu-1115-1-1', order: '1.1', level: 'Qualification', title: 'BA Public Affairs (2016 - 2019)',
          children: [{ id: 'edu-1115-1-1-1', order: '1.1.1', level: 'Major', title: 'Public Affairs' }],
        },
      ],
    },
  ],

  '1116': [
    {
      id: 'edu-1116-1', order: '1', level: 'Institution', title: 'NUST SEECS',
      children: [
        {
          id: 'edu-1116-1-1', order: '1.1', level: 'Qualification', title: 'BS Software Engineering (2015 - 2019)',
          children: [{ id: 'edu-1116-1-1-1', order: '1.1.1', level: 'Major', title: 'Software Engineering' }],
        },
      ],
    },
  ],

  '1117': [
    {
      id: 'edu-1117-1', order: '1', level: 'Institution', title: 'University of Manchester',
      children: [
        {
          id: 'edu-1117-1-1', order: '1.1', level: 'Qualification', title: 'BEng Mechanical Engineering (2014 - 2018)',
          children: [{ id: 'edu-1117-1-1-1', order: '1.1.1', level: 'Major', title: 'Mechanical Engineering' }],
        },
      ],
    },
  ],

  '1118': [
    {
      id: 'edu-1118-1', order: '1', level: 'Institution', title: 'Institute of Business Administration',
      children: [
        {
          id: 'edu-1118-1-1', order: '1.1', level: 'Qualification', title: 'BBA Banking & Finance (2015 - 2019)',
          children: [{ id: 'edu-1118-1-1-1', order: '1.1.1', level: 'Major', title: 'Banking & Finance' }],
        },
      ],
    },
  ],

  '1119': [
    {
      id: 'edu-1119-1', order: '1', level: 'Institution', title: 'LUMS',
      children: [
        {
          id: 'edu-1119-1-1', order: '1.1', level: 'Qualification', title: 'BSc Economics (2016 - 2020)',
          children: [{ id: 'edu-1119-1-1-1', order: '1.1.1', level: 'Major', title: 'Economics' }],
        },
      ],
    },
  ],
};