import { WorkItemTable } from '@/modules/work-items/components/work-item-table/WorkItemTable.tsx';

export default function WorkItemsPage() {
  return (
    <div className="wi-page-wrapper">
      <h1 className="wi-page-title">Work Items</h1>
      <WorkItemTable />
    </div>
  );
}