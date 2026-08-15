'use client';

import PageInfo         from './PageInfo';
import PageControls     from './PageControls';
import PageSizeSelector from './PageSizeSelector';
import { TableFooterProps } from '@/types';


const TableFooter = ({
  pageIndex,
  pageCount,
  pageSize,
  totalRows,
  canPrevPage,
  canNextPage,
  onFirstPage,
  onPrevPage,
  onNextPage,
  onLastPage,
  onPageSizeChange,
}: TableFooterProps) => {
  return (
    <tfoot className="ct-tfoot">
      <tr>
        <td colSpan={100} className="ct-tfoot-cell">
          <div className="tp-wrapper">
            <PageInfo
              pageIndex={pageIndex}
              pageSize={pageSize}
              totalRows={totalRows}
            />
            <PageControls
              pageIndex={pageIndex}
              pageCount={pageCount}
              canPrevPage={canPrevPage}
              canNextPage={canNextPage}
              onFirstPage={onFirstPage}
              onPrevPage={onPrevPage}
              onNextPage={onNextPage}
              onLastPage={onLastPage}
            />
            <PageSizeSelector
              pageSize={pageSize}
              onPageSizeChange={onPageSizeChange}
            />
          </div>
        </td>
      </tr>
    </tfoot>
  );
};

export default TableFooter;