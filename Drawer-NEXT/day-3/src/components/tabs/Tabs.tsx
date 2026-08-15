"use client";

import { useState } from "react";
import type { TabsProps } from "@/types";

export function Tabs({
  tabs,
  defaultActiveTab,
  activeTab: controlledActiveTab,
  onTabChange,
}: TabsProps) {
  const [internalActiveTab, setInternalActiveTab] = useState(
    defaultActiveTab ?? tabs[0]?.id
  );

  const isControlled = controlledActiveTab !== undefined;
  const activeTab = isControlled ? controlledActiveTab : internalActiveTab;

  function handleTabClick(tabId: string) {
    if (!isControlled) {
      setInternalActiveTab(tabId);
    }
    onTabChange?.(tabId);
  }

  const activeTabItem = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="tabs-container">
      <div className="tabs-list" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === activeTab}
            disabled={tab.disabled}
            className={`tabs-trigger ${
              tab.id === activeTab ? "tabs-trigger--active" : ""
            }`}
            onClick={() => handleTabClick(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tabs-content" role="tabpanel">
        {activeTabItem?.content}
      </div>
    </div>
  );
}