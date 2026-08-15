'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarLinkProps {
  href:  string;
  label: string;
  icon:  React.ReactNode;
}

const SidebarLink = ({ href, label, icon }: SidebarLinkProps) => {
  const pathname = usePathname();

  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`sl-link ${isActive ? 'sl-link--active' : ''}`}
    >
      <span className="sl-icon">{icon}</span>
      <span className="sl-label">{label}</span>
    </Link>
  );
};

export default SidebarLink;