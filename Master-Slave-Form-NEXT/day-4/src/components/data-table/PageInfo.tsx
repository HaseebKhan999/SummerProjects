'use client';

interface PageInfoProps {
  pageIndex: number;
  pageSize:  number;
  totalRows: number;
}

const PageInfo = ({ pageIndex, pageSize, totalRows }: PageInfoProps) => {
  const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const to   = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <span className="tp-info">
      {totalRows === 0
        ? 'No records'
        : `Showing ${from}-${to} of ${totalRows} records`}
    </span>
  );
};

export default PageInfo;