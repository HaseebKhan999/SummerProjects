// modules/customers/components/customer-drawer/CustomerDrawer.tsx
"use client";

import { useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { Tabs } from "@/components/tabs/Tabs";
import type { TabItem } from "@/types";
import { CustomerOverviewTab } from "./Tabs/CustomerOverviewTab";
import { CustomerHistoryTab } from "./Tabs/CustomerHistoryTab";
import { CustomerDocumentsTab } from "./Tabs/CustomerDocumentsTab";
import { CustomerReservationsTab } from "./Tabs/CustomerReservationsTab";
import { CustomerLocationTab } from "./Tabs/CustomerLocationTab";
import { CustomerDataTab } from "./Tabs/CustomerDataTab";
import { CustomerEditTab } from "./Tabs/CustomerEditTab";

interface CustomerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  customerId: string;
  initialTab?: string;
}

export function CustomerDrawer({
  isOpen,
  onClose,
  customerId,
  initialTab = "overview",
}: CustomerDrawerProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  const tabs: TabItem[] = [
    { id: "overview", label: "Overview", content: <CustomerOverviewTab customerId={customerId} /> },
    { id: "history", label: "History", content: <CustomerHistoryTab customerId={customerId} /> },
    { id: "documents", label: "Documents", content: <CustomerDocumentsTab customerId={customerId} /> },
    { id: "reservations", label: "Reservations", content: <CustomerReservationsTab customerId={customerId} /> },
    { id: "location", label: "Location", content: <CustomerLocationTab customerId={customerId} /> },
    { id: "data", label: "Data", content: <CustomerDataTab customerId={customerId} /> },
    { id: "edit", label: "Edit", content: <CustomerEditTab customerId={customerId} /> },
  ];

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Customer Details" resizable>
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </Drawer>
  );
}