// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyForm = any;
import { Row, RowData } from '@tanstack/react-table';

export interface Customer {
  id:            number;
  firstName:     string;
  lastName:      string;
  email:         string;
  status:        string;
  maritalStatus: string;
  gender:        string;
  startDate:     string;
}

export type CustomerFormData = Omit<Customer, 'id'>;
export type FormMode = 'create' | 'view' | 'edit';

export interface CustomerFormProps {
  form:         AnyForm;
  mode:         FormMode;
  onSubmit:     () => void;
  onDiscard:    () => void;
  onStartEdit:  () => void;
  onCancelEdit: () => void;
}

export interface CustomerEndDateData {
  country:          string;
  city:             string;
  estimatedEndDate: string;
  address:          string;
}

export interface CustomerEndDateRecord {
  id:               number;
  country:          string;
  city:             string;
  estimatedEndDate: string;
  address:          string;
}

export interface CustomerDetailsRecord {
  id:            number;
  firstName:     string;
  lastName:      string;
  email:         string;
  maritalStatus: string;
  gender:        string;
  country:       string;
  city:          string;
  address:       string;
}

export interface ProgressDetailsRecord {
  id:               number;
  status:           string;
  startDate:        string;
  estimatedEndDate: string;
}

// ── Documents ─────────────────────────────────────────────────────────
export type DocumentSlot =
  | 'id'
  | 'passport'
  | 'visa'
  | 'driverLicense'
  | 'proofOfAddress'
  | 'bankStatement'
  | 'employmentLetter'
  | 'taxCertificate'
  | 'medicalCertificate'
  | 'educationalCertificate';

export interface DocumentFile {
  slot:  DocumentSlot;
  title: string;
  file:  File;
  url:   string; // local object URL for preview, swap for MinIO URL later
}

export type TabId = 'basic' | 'endDate' | 'documents';

export interface TabConfig {
  id:    TabId;
  label: string;
}

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  label:        string;
  id:           string;
  value:        string;
  onChange:     (value: string) => void;
  options:      DropdownOption[];
  placeholder?: string;
  disabled?:    boolean;
  error?:       string;
}

export interface ActionButtonsProps {
  record:   CustomerDetailsRecord;
  onView:   (record: CustomerDetailsRecord) => void;
  onEdit:   (record: CustomerDetailsRecord) => void;
  onDelete: (id: number) => void;
}

export interface TableRowProps {
  row:        Row<CustomerDetailsRecord>;
  onView:     (record: CustomerDetailsRecord) => void;
  onEdit:     (record: CustomerDetailsRecord) => void;
  onDelete:   (id: number) => void;
  isSelected: boolean;
  onToggle:   () => void;
}

export interface CustomerTableProps {
  records:   CustomerDetailsRecord[];
  isLoading: boolean;
  onView:    (record: CustomerDetailsRecord) => void;
  onEdit:    (record: CustomerDetailsRecord) => void;
  onDelete:  (id: number) => void;
}

export interface TableFilterProps {
  globalFilter:   string;
  onFilterChange: (value: string) => void;
  placeholder?:   string;
}

export interface TablePaginationProps {
  pageIndex:        number;
  pageCount:        number;
  pageSize:         number;
  totalRows:        number;
  canPrevPage:      boolean;
  canNextPage:      boolean;
  onFirstPage:      () => void;
  onPrevPage:       () => void;
  onNextPage:       () => void;
  onLastPage:       () => void;
  onPageSizeChange: (size: number) => void;
}

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterType?: 'text' | 'select';
    options?:    DropdownOption[];
  }
}

export interface TextInputProps {
  label:        string;
  id:           string;
  value:        string;
  onChange:     (value: string) => void;
  placeholder?: string;
  type?:        string;
  readOnly?:    boolean;
  error?:       string;
}

export interface UseDragAndDropProps {
  columnOrder:         string[];
  rowOrder:            string[];
  onColumnOrderChange: (order: string[]) => void;
  onRowOrderChange:    (order: string[]) => void;
}

export interface TableFooterProps {
  pageIndex:        number;
  pageCount:        number;
  pageSize:         number;
  totalRows:        number;
  canPrevPage:      boolean;
  canNextPage:      boolean;
  onFirstPage:      () => void;
  onPrevPage:       () => void;
  onNextPage:       () => void;
  onLastPage:       () => void;
  onPageSizeChange: (size: number) => void;
}

export interface TextAreaProps {
  label:        string;
  id:           string;
  value:        string;
  onChange:     (value: string) => void;
  placeholder?: string;
  readOnly?:    boolean;
  error?:       string;
  rows?:        number;
}


// Persisted shape (what lives in the store / API)
export interface DocumentRecord {
  id:       number; // customer id (foreign key)
  slot:     DocumentSlot;
  title:    string;
  fileName: string;
  fileType: string;
  fileSize: number;
  url:      string;
}

// Joined shape for the global documents table
export interface DocumentDetailsRecord {
  id:           number;
  customerName: string;
  slot:         DocumentSlot;
  documentType: string;
  fileName:     string;
  status:       'Uploaded' | 'Missing';
}
