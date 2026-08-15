'use client';

import { ReactNode } from 'react';
import { UserIcon } from '@/assets/icons';

interface SectionHeaderProps {
  label:     string;
  icon?:     ReactNode;
  isActive?: boolean;
  onClick?:  () => void;
}

const SectionHeader = ({ label, icon, isActive, onClick }: SectionHeaderProps) => {
  const isTab = typeof onClick === 'function';

  return (
    <div
      className={`sh-wrapper ${isTab ? 'sh-wrapper--tab' : ''} ${isActive ? 'sh-wrapper--active' : ''}`}
      onClick={onClick}
      role={isTab ? 'button' : undefined}
      tabIndex={isTab ? 0 : undefined}
    >
      <span className="sh-icon">{icon ?? <UserIcon />}</span>
      <span className="sh-label">{label}</span>
    </div>
  );
};

export default SectionHeader;