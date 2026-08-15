'use client';

import PaginationButton from '@/components/data-table/PaginationButton';
import SubmitButton     from '@/components/ui/SubmitButton';
import DiscardButton    from '@/components/ui/DiscardButton';

interface FormFooterProps {
  isFirstTab:   boolean;
  isLastTab:    boolean;
  submitLabel:  string;
  discardLabel: string;
  onFirst:      () => void;
  onPrev:       () => void;
  onNext:       () => void;
  onLast:       () => void;
  onSubmit:     () => void;
  onDiscard:    () => void;
}

const FormFooter = ({
  isFirstTab,
  isLastTab,
  submitLabel,
  discardLabel,
  onFirst,
  onPrev,
  onNext,
  onLast,
  onSubmit,
  onDiscard,
}: FormFooterProps) => {
  return (
    <div className="ff-wrapper">

      {/* Left — prev navigation */}
      <div className="ff-nav">
        <PaginationButton iconOnly variant="first" onClick={onFirst} disabled={isFirstTab} />
        <PaginationButton iconOnly variant="prev"  onClick={onPrev}  disabled={isFirstTab} />
      </div>

      {/* Center — actions */}
      <div className="ff-actions">
        <SubmitButton  onClick={onSubmit}  label={submitLabel}  />
        <DiscardButton onClick={onDiscard} label={discardLabel} />
      </div>

      {/* Right — next navigation */}
      <div className="ff-nav">
        <PaginationButton iconOnly variant="next" onClick={onNext} disabled={isLastTab} />
        <PaginationButton iconOnly variant="last" onClick={onLast} disabled={isLastTab} />
      </div>

    </div>
  );
};

export default FormFooter;