'use client';

import { ChevronRightIcon } from '@/assets/icons';

interface ExpandArrowProps {
  canExpand: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}

export function ExpandArrow({ canExpand, isExpanded, onToggle }: ExpandArrowProps) {
  if (!canExpand) {
    return <span className="tree-arrow-placeholder" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-label={isExpanded ? 'Collapse row' : 'Expand row'}
      aria-expanded={isExpanded}
      className="tree-arrow-button"
    >
      <ChevronRightIcon
        className={isExpanded ? 'tree-arrow-icon tree-arrow-icon-expanded' : 'tree-arrow-icon'}
      />
    </button>
  );
}