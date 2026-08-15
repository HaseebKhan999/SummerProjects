'use client';

import { HeaderGroup } from '@tanstack/react-table';
import { ProgressDetailsRecord } from '@/types';
import TableHeader            from '@/components/data-table/TableHeader';
import ColumnTextFilter       from '@/components/filters/ColumnTextFilter';
import ColumnSelectFilter     from '@/components/filters/ColumnSelectFilter';
import DraggableColumnHeader  from '@/components/data-table/DraggableColumnHeader';

interface EndDateTableHeaderProps {
  headerGroups: HeaderGroup<ProgressDetailsRecord>[];
}

const EndDateTableHeader = ({ headerGroups }: EndDateTableHeaderProps) => {
  return (
    <TableHeader
      headerGroups={headerGroups}
      showDragHandle={true}
      showActionsColumn={false}

      renderHeader={(header) => (
        <DraggableColumnHeader key={header.id} header={header} />
      )}

      filterRow={(headerId) => {
        const header = headerGroups[0]?.headers.find((h) => h.id === headerId);
        if (!header) return null;
        const filterType = header.column.columnDef.meta?.filterType;
        const options    = header.column.columnDef.meta?.options;
        if (filterType === 'text')
          return <ColumnTextFilter<ProgressDetailsRecord> column={header.column} />;
        if (filterType === 'select' && options)
          return <ColumnSelectFilter<ProgressDetailsRecord> column={header.column} options={options} />;
        return null;
      }}
    />
  );
};

export default EndDateTableHeader;