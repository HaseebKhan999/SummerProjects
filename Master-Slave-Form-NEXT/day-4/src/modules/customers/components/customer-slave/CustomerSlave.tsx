'use client';

import { SlavePart } from '@/components/master-slave/SlavePart';
import { CustomerTabs } from '../customer-tabs/CustomerTabs';
import { CustomerTabContent } from '../customer-tabs/CustomerTabContent';
import { customerTabs } from '../../constants/customerTabs';

export const CustomerSlave = () => {
  return (
    <SlavePart defaultTabId={customerTabs[0].id} className="customer-tabs">
      {({ activeTabId, onTabChange }) => (
        <>
          <CustomerTabs activeTabId={activeTabId} onTabChange={onTabChange} />
          <div className="customer-tabs__content">
            <CustomerTabContent activeTabId={activeTabId} />
          </div>
        </>
      )}
    </SlavePart>
  );
};