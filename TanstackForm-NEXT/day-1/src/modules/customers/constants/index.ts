import { DropdownOption, CustomerFormData, CustomerEndDateData, TabConfig, DocumentSlot } from '../../../types';
export { getButtonConfig } from './buttonConfig';

export const STATUS_OPTIONS: DropdownOption[] = [
  { value: 'Not Started', label: 'Not Started' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed',   label: 'Completed'   },
  { value: 'On Hold',     label: 'On Hold'      },
];

export const MARITAL_OPTIONS: DropdownOption[] = [
  { value: 'Single',   label: 'Single'   },
  { value: 'Married',  label: 'Married'  },
  { value: 'Divorced', label: 'Divorced' },
  { value: 'Widowed',  label: 'Widowed'  },
];

export const GENDER_OPTIONS: DropdownOption[] = [
  { value: 'Male',              label: 'Male'              },
  { value: 'Female',            label: 'Female'            },
  { value: 'Other',             label: 'Other'             },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
];

export const COUNTRY_OPTIONS: DropdownOption[] = [
  { value: 'Pakistan',  label: 'Pakistan'  },
  { value: 'USA',       label: 'USA'       },
  { value: 'UK',        label: 'UK'        },
  { value: 'Canada',    label: 'Canada'    },
  { value: 'Australia', label: 'Australia' },
  { value: 'UAE',       label: 'UAE'       },
];

export const CITY_MAP: Record<string, DropdownOption[]> = {
  Pakistan:  [
    { value: 'Karachi',   label: 'Karachi'   },
    { value: 'Lahore',    label: 'Lahore'    },
    { value: 'Islamabad', label: 'Islamabad' },
    { value: 'Peshawar',  label: 'Peshawar'  },
    { value: 'Quetta',    label: 'Quetta'    },
  ],
  USA: [
    { value: 'New York',    label: 'New York'    },
    { value: 'Washington',  label: 'Washington'  },
    { value: 'Los Angeles', label: 'Los Angeles' },
    { value: 'Chicago',     label: 'Chicago'     },
    { value: 'Houston',     label: 'Houston'     },
  ],
  UK: [
    { value: 'London',     label: 'London'     },
    { value: 'Manchester', label: 'Manchester' },
    { value: 'Birmingham', label: 'Birmingham' },
    { value: 'Edinburgh',  label: 'Edinburgh'  },
  ],
  Canada: [
    { value: 'Toronto',   label: 'Toronto'   },
    { value: 'Vancouver', label: 'Vancouver' },
    { value: 'Montreal',  label: 'Montreal'  },
    { value: 'Calgary',   label: 'Calgary'   },
  ],
  Australia: [
    { value: 'Sydney',    label: 'Sydney'    },
    { value: 'Melbourne', label: 'Melbourne' },
    { value: 'Brisbane',  label: 'Brisbane'  },
    { value: 'Perth',     label: 'Perth'     },
  ],
  UAE: [
    { value: 'Dubai',     label: 'Dubai'     },
    { value: 'Abu Dhabi', label: 'Abu Dhabi' },
    { value: 'Sharjah',   label: 'Sharjah'   },
  ],
};

export const EMPTY_FORM: CustomerFormData = {
  firstName:     '',
  lastName:      '',
  email:         '',
  status:        '',
  maritalStatus: '',
  gender:        '',
  startDate:     '',
};

export const EMPTY_END_DATE_FORM: CustomerEndDateData = {
  country:          '',
  city:             '',
  estimatedEndDate: '',
  address:          '',
};

export const CUSTOMER_FIELD_LABELS = {
  firstName:     'First Name',
  lastName:      'Last Name',
  email:         'Email Address',
  status:        'Progress Status',
  maritalStatus: 'Marital Status',
  gender:        'Gender Identity',
  startDate:     'Estimated Start Date',
} as const;

export const END_DATE_FIELD_LABELS = {
  country:          'Country',
  city:             'City',
  estimatedEndDate: 'Estimated End Date',
  address:          'Address',
} as const;

export const DOCUMENT_SLOT_LABELS: Record<string, string> = {
  id:       'ID Document',
  passport: 'Passport / Visa',
  address:  'Proof of Address',
};

export const FORM_TABS: TabConfig[] = [
  { id: 'basic',     label: 'Basic'     },
  { id: 'endDate',   label: 'Progress'  },
  { id: 'documents', label: 'Documents' },
];



export interface DocumentSlotConfig {
  slot:        DocumentSlot;
  label:       string;
  description: string;
}

export const DOCUMENT_SLOT_CONFIGS: DocumentSlotConfig[] = [
  { slot: 'id',                   label: 'ID Document',           description: 'National ID or CNIC'               },
  { slot: 'passport',             label: 'Passport',              description: 'Valid passport document'           },
  { slot: 'visa',                 label: 'Visa',                  description: 'Valid visa document'               },
  { slot: 'driverLicense',        label: 'Driver\'s License',     description: 'Valid driver\'s license'           },
  { slot: 'proofOfAddress',       label: 'Proof of Address',      description: 'Utility bill or bank statement'    },
  { slot: 'bankStatement',        label: 'Bank Statement',        description: 'Recent bank statement'             },
  { slot: 'employmentLetter',     label: 'Employment Letter',     description: 'Letter from employer'              },
  { slot: 'taxCertificate',       label: 'Tax Certificate',       description: 'Tax registration certificate'      },
  { slot: 'medicalCertificate',   label: 'Medical Certificate',   description: 'Medical fitness certificate'       },
  { slot: 'educationalCertificate', label: 'Educational Certificate', description: 'Degree or diploma certificate' },
];

export const ALL_DOCUMENT_SLOTS: DocumentSlot[] = DOCUMENT_SLOT_CONFIGS.map((c) => c.slot);
