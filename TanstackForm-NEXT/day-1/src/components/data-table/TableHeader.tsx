'use client';

import { Fragment, ReactNode } from 'react';
import { HeaderGroup, Header, flexRender, RowData } from '@tanstack/react-table';

interface TableHeaderProps<TData extends RowData> {
  headerGroups:  HeaderGroup<TData>[];
  checkboxCell?: ReactNode;
  renderHeader?: (header: Header<TData, unknown>) => ReactNode;
  filterRow?:    (headerId: string) => ReactNode;
  showDragHandle?: boolean;
  showActionsColumn?: boolean;
}

const TableHeader = <TData extends RowData>({
  headerGroups,
  checkboxCell,
  renderHeader,
  filterRow,
  showDragHandle = false,
  showActionsColumn = true,
}: TableHeaderProps<TData>) => {
  return (
    <thead className="ct-thead">
      {headerGroups.map((headerGroup) => (
        <Fragment key={headerGroup.id}>

          {/* Sort row */}
          <tr className="ct-header-row">

            {/* Drag handle column header */}
            {showDragHandle && (
              <th className="ct-th ct-drag-cell" />
            )}

            {/* Checkbox column header */}
            {checkboxCell && (
              <th className="ct-th ct-th--checkbox">
                {checkboxCell}
              </th>
            )}

            {headerGroup.headers.map((header) =>
              renderHeader ? (
                renderHeader(header)
              ) : (
                <th
                  key={header.id}
                  className={`ct-th ${header.column.getCanSort() ? 'ct-th--sortable' : ''}`}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <div className="ct-th-content">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <span className="ct-sort-icon">
                      {header.column.getIsSorted() === 'asc'  ? '↑' :
                       header.column.getIsSorted() === 'desc' ? '↓' : '↕'}
                    </span>
                  </div>
                </th>
              )
            )}
            {showActionsColumn && <th className="ct-th">Actions</th>}
          </tr>

          {/* Filter row */}
          {filterRow && (
            <tr className="ct-filter-row">
              {showDragHandle && <td className="ct-filter-cell" />}
              {checkboxCell  && <td className="ct-filter-cell" />}
              {headerGroup.headers.map((header) => (
                <td key={`filter-${header.id}`} className="ct-filter-cell">
                  {filterRow(header.id)}
                </td>
              ))}
              {showActionsColumn && <td className="ct-filter-cell" />}
            </tr>
          )}

        </Fragment>
      ))}
    </thead>
  );
};

export default TableHeader;