'use client';

import { SkipFirstIcon, ChevronLeftIcon, ChevronRightIcon, SkipLastIcon } from '@/assets/icons';

interface PaginationButtonProps {
  onClick:   () => void;
  disabled:  boolean;
  variant:   'first' | 'prev' | 'next' | 'last';
  iconOnly?: boolean;
}

const CONFIGS = {
  first: { label: 'First', iconPosition: 'left'  as const, tooltip: 'First page',    icon: <SkipFirstIcon />    },
  prev:  { label: 'Prev',  iconPosition: 'left'  as const, tooltip: 'Previous page', icon: <ChevronLeftIcon />  },
  next:  { label: 'Next',  iconPosition: 'right' as const, tooltip: 'Next page',     icon: <ChevronRightIcon /> },
  last:  { label: 'Last',  iconPosition: 'right' as const, tooltip: 'Last page',     icon: <SkipLastIcon />     },
};

const PaginationButton = ({ onClick, disabled, variant, iconOnly = false }: PaginationButtonProps) => {
  const { label, icon, iconPosition, tooltip } = CONFIGS[variant];

  return (
    <div className="tp-btn-wrapper">
      <button
        className={iconOnly ? 'tp-btn-icon' : 'tp-btn'}
        onClick={onClick}
        disabled={disabled}
        aria-label={tooltip}
      >
        {iconOnly ? (
          icon
        ) : (
          <>
            {iconPosition === 'left'  && icon}
            {label}
            {iconPosition === 'right' && icon}
          </>
        )}
      </button>
      <span className="tp-tooltip">{tooltip}</span>
    </div>
  );
};

export default PaginationButton;