'use client';

import { useState } from 'react';
import { RecordTitleBar } from '@/components/shared/RecordTitleBar';

interface MasterPartProps {
  recordNumber?: string | number;
  recordLabel: string;
  entityId: string | number;
  entityName: string;
  className?: string;
  children: React.ReactNode;
}

export const MasterPart = ({
  recordNumber,
  recordLabel,
  entityId,
  entityName,
  className,
  children,
}: MasterPartProps) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isPinned, setIsPinned] = useState(false);

  return (
    <div className={className}>
      <RecordTitleBar
        recordNumber={recordNumber}
        recordLabel={recordLabel}
        entityId={entityId}
        entityName={entityName}
        isExpanded={isExpanded}
        onDropdownClick={() => setIsExpanded((prev) => !prev)}
        isPinned={isPinned}
        onPinToggle={() => setIsPinned((prev) => !prev)}
      />

      {isExpanded && children}
    </div>
  );
};