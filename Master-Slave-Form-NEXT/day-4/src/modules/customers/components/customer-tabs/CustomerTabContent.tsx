'use client';

import { customerTabs } from '../../constants/customerTabs';
import { CustomerTable } from '../customer-table/CustomerTable';
import { EducationHistoryTable } from '../customer-details/Education/EducationHistoryTable';
import { EmploymentHistoryTable } from '../customer-details/Employment/EmploymentHistoryTable';
import { CompensationSummary } from '../customer-details/Compensation/CompensationSummary';

interface CustomerTabContentProps {
  activeTabId: string;
}

export const CustomerTabContent = ({ activeTabId }: CustomerTabContentProps) => {
  if (activeTabId === 'summary') return <CustomerTable />;
  if (activeTabId === 'personal') return <EducationHistoryTable />;
  if (activeTabId === 'employment') return <EmploymentHistoryTable />;
  if (activeTabId === 'compensation') return <CompensationSummary />;
  return (
    <p className="customer-tabs__placeholder">
      Content for {customerTabs.find((t) => t.id === activeTabId)?.label} goes here.
    </p>
  );
};