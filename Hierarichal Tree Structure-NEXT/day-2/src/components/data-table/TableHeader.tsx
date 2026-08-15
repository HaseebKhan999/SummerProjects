import { flexRender, type Table as ReactTable } from '@tanstack/react-table';

interface TableHeaderProps<TData> {
  table: ReactTable<TData>;
}

export function TableHeader<TData>({ table }: TableHeaderProps<TData>) {
  return (
    <thead>
      {table.getHeaderGroups().map((headerGroup) => (
        <tr key={headerGroup.id} className="dt-header-row">
          {headerGroup.headers.map((header) => (
            <th
              key={header.id}
              className="dt-header-cell"
              style={{ width: header.getSize() }}
            >
              {header.isPlaceholder
                ? null
                : flexRender(header.column.columnDef.header, header.getContext())}
            </th>
          ))}
        </tr>
      ))}
    </thead>
  );
}