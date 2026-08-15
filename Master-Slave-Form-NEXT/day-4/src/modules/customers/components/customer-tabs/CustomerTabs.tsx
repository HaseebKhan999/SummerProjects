'use client';

import { Tabs } from '@/components/tabs/Tabs';
import { customerTabs } from '../../constants/customerTabs';

interface CustomerTabsProps {
  activeTabId: string;
  onTabChange: (id: string) => void;
}

export const CustomerTabs = ({ activeTabId, onTabChange }: CustomerTabsProps) => (
  <Tabs tabs={customerTabs} activeTabId={activeTabId} onTabChange={onTabChange} />
);