'use client';

import { HeaderGroup, Header, RowData } from '@tanstack/react-table';
import TableHeader           from './TableHeader';
import ColumnTextFilter      from '@/components/filters/ColumnTextFilter';
import ColumnSelectFilter    from '@/components/filters/ColumnSelectFilter';
import SelectionCheckbox     from './SelectionCheckbox';
import DraggableColumnHeader from './DraggableColumnHeader';

interface DataTableHeaderProps<TData extends RowData> {
  headerGroups:       HeaderGroup<TData>[];
  allRecords:         TData[];
  isAllSelected:      (records: TData[]) => boolean;
  isIndeterminate:    (records: TData[]) => boolean;
  onToggleAll:        (records: TData[]) => void;
  showActionsColumn?: boolean;
}

const DataTableHeader = <TData extends RowData>({
  headerGroups,
  allRecords,
  isAllSelected,
  isIndeterminate,
  onToggleAll,
  showActionsColumn = true,
}: DataTableHeaderProps<TData>) => {
  return (
    <TableHeader
      headerGroups={headerGroups}
      showDragHandle={true}
      showActionsColumn={showActionsColumn}

      checkboxCell={
        <SelectionCheckbox
          checked={isAllSelected(allRecords)}
          indeterminate={isIndeterminate(allRecords)}
          onChange={() => onToggleAll(allRecords)}
          ariaLabel="Select all records"
        />
      }

      renderHeader={(header: Header<TData, unknown>) => (
        <DraggableColumnHeader key={header.id} header={header} />
      )}

      filterRow={(headerId: string) => {
        const header = headerGroups[0]?.headers.find((h) => h.id === headerId);
        if (!header) return null;
        const filterType = header.column.columnDef.meta?.filterType;
        const options    = header.column.columnDef.meta?.options;
        if (filterType === 'text')
          return <ColumnTextFilter<TData> column={header.column} />;
        if (filterType === 'select' && options)
          return <ColumnSelectFilter<TData> column={header.column} options={options} />;
        return null;
      }}
    />
  );
};

export default DataTableHeader;