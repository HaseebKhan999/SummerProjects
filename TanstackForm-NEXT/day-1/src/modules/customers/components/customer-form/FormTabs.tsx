'use client';

import { TabId, TabConfig } from '@/types';
import { UserIcon, CalendarIcon } from '@/assets/icons';
import SectionHeader from '@/components/shared/Sectionheader';

interface FormTabsProps {
  tabs:        TabConfig[];
  activeTab:   TabId;
  onTabChange: (id: TabId) => void;
}

const TAB_ICONS: Record<TabId, React.ReactNode> = {
  basic:   <UserIcon     width={13} height={13} />,
  endDate: <CalendarIcon width={13} height={13} />,
};

const FormTabs = ({ tabs, activeTab, onTabChange }: FormTabsProps) => {
  return (
    <div className="ft-wrapper">
      {tabs.map((tab) => (
        <SectionHeader
          key={tab.id}
          label={tab.label}
          icon={TAB_ICONS[tab.id]}
          isActive={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
        />
      ))}
    </div>
  );
};

export default FormTabs;