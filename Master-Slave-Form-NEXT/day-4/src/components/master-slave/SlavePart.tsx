'use client';

import { useState } from 'react';

interface SlavePartRenderProps {
  activeTabId: string;
  onTabChange: (id: string) => void;
}

interface SlavePartProps {
  defaultTabId: string;
  className?: string;
  children: (state: SlavePartRenderProps) => React.ReactNode;
}

// Generic: owns tab-switching state and the outer wrapper only. Knows
// nothing about Tabs, tab lists, or content — the caller supplies both
// via children, so the actual tab-bar and content components stay
// visible, explicit calls in the module layer, not hidden in here.
export const SlavePart = ({ defaultTabId, className, children }: SlavePartProps) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId);

  return (
    <div className={className}>
      {children({ activeTabId, onTabChange: setActiveTabId })}
    </div>
  );
};