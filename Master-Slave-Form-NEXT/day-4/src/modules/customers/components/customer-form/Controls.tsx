'use client';

import PaginationButton from '@/components/data-table/PaginationButton';
import ActionButton from '@/components/ui/ActionButton';

interface ControlsProps {
  onSubmit: () => void;
  onDiscard: () => void;
  onFirst: () => void;
  onPrev: () => void;
  onNext: () => void;
  onLast: () => void;
  isFirstDisabled?: boolean;
  isPrevDisabled?: boolean;
  isNextDisabled?: boolean;
  isLastDisabled?: boolean;
  isSubmitDisabled?: boolean;
  submitLabel?: string;
  discardLabel?: string;
}

const Controls = ({
  onSubmit,
  onDiscard,
  onFirst,
  onPrev,
  onNext,
  onLast,
  isFirstDisabled = false,
  isPrevDisabled = false,
  isNextDisabled = false,
  isLastDisabled = false,
  isSubmitDisabled = false,
  submitLabel,
  discardLabel,
}: ControlsProps) => {
  return (
    <div className="record-controls-row">
      <PaginationButton variant="first" onClick={onFirst} disabled={isFirstDisabled} iconOnly />
      <PaginationButton variant="prev" onClick={onPrev} disabled={isPrevDisabled} iconOnly />

      <ActionButton variant="submit" onClick={onSubmit} disabled={isSubmitDisabled} label={submitLabel} />
      <ActionButton variant="discard" onClick={onDiscard} label={discardLabel} />

      <PaginationButton variant="next" onClick={onNext} disabled={isNextDisabled} iconOnly />
      <PaginationButton variant="last" onClick={onLast} disabled={isLastDisabled} iconOnly />
    </div>
  );
};

export default Controls;