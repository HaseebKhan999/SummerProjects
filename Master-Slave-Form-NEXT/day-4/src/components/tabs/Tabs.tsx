'use client';

import { TabsProps } from '@/types';

export const Tabs = ({ tabs, activeTabId, onTabChange }: TabsProps) => {
  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`tabs__item ${
            tab.id === activeTabId ? 'tabs__item--active' : ''
          }`}
          onClick={() => !tab.disabled && onTabChange(tab.id)}
          disabled={tab.disabled}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};