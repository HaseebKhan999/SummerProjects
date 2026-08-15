export interface RecordTitleBarProps {
  recordNumber?: string | number;
  recordLabel: string;
  entityId: string | number;
  entityName: string;
  isPinned?: boolean;
  onPinToggle?: () => void;
  isExpanded?: boolean;
  onDropdownClick?: () => void;
}

export type FormFieldType = 'text' | 'select' | 'date' | 'textarea';

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface FormFieldProps {
  label: string;
  name: string;
  type?: FormFieldType;
  value: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  options?: FormFieldOption[];
  rows?: number;
}
export interface FieldConfig {
  name: string;
  label: string;
  type?: FormFieldType;
  placeholder?: string;
  readOnly?: boolean;
  required?: boolean;
  options?: FormFieldOption[];
  rows?: number;
}

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTabId: string;
  onTabChange: (tabId: string) => void;
}

import { ColumnDef } from '@tanstack/react-table';

export interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  storageKey: string; // namespaces localStorage keys per table instance
}

export interface CustomerListItem {
  empId: string;
  personId: string;
  employeeName: string;
  employeeStatus: string;
  organizationCode: string;
  organizationName: string;
  positionId: string;
}
export interface KeyValueRowProps {
  label: string;
  value: string | number;
  emphasize?: boolean;
}

export interface LineItem {
  id: string;
  label: string;
  amount: number;
}

export interface LineItemsTableProps {
  items: LineItem[];
  totalLabel?: string;
  currency?: string;
}
import { Row } from '@tanstack/react-table';

export type TableId = string | number;

export interface ActionButtonsProps<T extends { id: TableId }> {
  record:   T;
  onView?:   (record: T) => void;
  onEdit?:   (record: T) => void;
  onDelete?: (id: T['id']) => void;
}

export interface TableRowProps<T extends { id: TableId }> {
  row:        Row<T>;
  onView?:     (record: T) => void;
  onEdit?:     (record: T) => void;
  onDelete?:   (id: T['id']) => void;
  isSelected: boolean;
  onToggle:   () => void;
}

export interface DropdownOption {
  value: string;
  label: string;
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

export type TableFooterProps = TablePaginationProps;

export interface UseDragAndDropProps {
  columnOrder:         string[];
  rowOrder:            string[];
  onColumnOrderChange: (order: string[]) => void;
  onRowOrderChange:    (order: string[]) => void;
}

import { RowData } from '@tanstack/react-table';

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterType?: 'text' | 'select';
    options?:    DropdownOption[];
  }
}


export interface CustomerListItem {
  empId: string;
  personId: string;
  employeeName: string;
  employeeStatus: string;
  organizationCode: string;
  organizationName: string;
  role: string;
  positionId: string;
}
