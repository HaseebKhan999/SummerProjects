'use client';

import { UserIcon, TableIcon, CalendarIcon, EyeIcon} from '@/assets/icons';
import SidebarLink from './SidebarLink';

const Sidebar = () => {
  return (
    <aside className="sb-sidebar">

      <div className="sb-brand">
        <span className="sb-brand-icon">
          <UserIcon width={20} height={20} />
        </span>
        <span className="sb-brand-label">CRM</span>
      </div>

      <div className="sb-divider" />

      <nav className="sb-nav">
        <p className="sb-nav-label">Management</p>
        <SidebarLink
          href="/customers"
          label="Customer Details"
          icon={<TableIcon />}
        />
        <SidebarLink
          href="/customers/end-date"
          label="Progress Details"
          icon={<CalendarIcon />}
        />
        <SidebarLink
          href="/customers/documents"
          label="Documents"
          icon={<EyeIcon />}
        />
      </nav>

    </aside>
  );
};

export default Sidebar;