'use client';

import { HeaderGroup } from '@tanstack/react-table';
import { CustomerDetailsRecord } from '@/types';
import TableHeader           from '@/components/data-table/TableHeader';
import ColumnTextFilter      from '@/components/filters/ColumnTextFilter';
import ColumnSelectFilter    from '@/components/filters/ColumnSelectFilter';
import SelectionCheckbox     from '@/components/data-table/SelectionCheckbox';
import DraggableColumnHeader from '@/components/data-table/DraggableColumnHeader';

interface CustomerTableHeaderProps {
  headerGroups:    HeaderGroup<CustomerDetailsRecord>[];
  allRecords:      CustomerDetailsRecord[];
  isAllSelected:   (records: CustomerDetailsRecord[]) => boolean;
  isIndeterminate: (records: CustomerDetailsRecord[]) => boolean;
  onToggleAll:     (records: CustomerDetailsRecord[]) => void;
}

const CustomerTableHeader = ({
  headerGroups,
  allRecords,
  isAllSelected,
  isIndeterminate,
  onToggleAll,
}: CustomerTableHeaderProps) => {
  return (
    <TableHeader
      headerGroups={headerGroups}
      showDragHandle={true}

      checkboxCell={
        <SelectionCheckbox
          checked={isAllSelected(allRecords)}
          indeterminate={isIndeterminate(allRecords)}
          onChange={() => onToggleAll(allRecords)}
          ariaLabel="Select all records"
        />
      }

      renderHeader={(header) => (
        <DraggableColumnHeader key={header.id} header={header} />
      )}

      filterRow={(headerId) => {
        const header = headerGroups[0]?.headers.find((h) => h.id === headerId);
        if (!header) return null;
        const filterType = header.column.columnDef.meta?.filterType;
        const options    = header.column.columnDef.meta?.options;
        if (filterType === 'text')
          return <ColumnTextFilter<CustomerDetailsRecord> column={header.column} />;
        if (filterType === 'select' && options)
          return <ColumnSelectFilter<CustomerDetailsRecord> column={header.column} options={options} />;
        return null;
      }}
    />
  );
};

export default CustomerTableHeader;