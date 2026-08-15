'use client';

import PaginationButton from './PaginationButton';

interface PageControlsProps {
  pageIndex:   number;
  pageCount:   number;
  canPrevPage: boolean;
  canNextPage: boolean;
  onFirstPage: () => void;
  onPrevPage:  () => void;
  onNextPage:  () => void;
  onLastPage:  () => void;
}

const PageControls = ({
  pageIndex,
  pageCount,
  canPrevPage,
  canNextPage,
  onFirstPage,
  onPrevPage,
  onNextPage,
  onLastPage,
}: PageControlsProps) => {
  return (
    <div className="tp-controls">
      <PaginationButton
        variant="first"
        onClick={onFirstPage}
        disabled={!canPrevPage}
      />
      <PaginationButton
        variant="prev"
        onClick={onPrevPage}
        disabled={!canPrevPage}
      />
      <span className="tp-page-indicator">
        Page {pageIndex + 1} of {pageCount || 1}
      </span>
      <PaginationButton
        variant="next"
        onClick={onNextPage}
        disabled={!canNextPage}
      />
      <PaginationButton
        variant="last"
        onClick={onLastPage}
        disabled={!canNextPage}
      />
    </div>
  );
};

export default PageControls;