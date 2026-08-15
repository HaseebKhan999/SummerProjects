'use client';

import { useRouter } from 'next/navigation';

interface NavButtonProps {
  href:     string;
  label:    string;
  variant?: 'primary' | 'secondary';
  icon?:    React.ReactNode;
}

const NavButton = ({ href, label, variant = 'primary', icon }: NavButtonProps) => {
  const router = useRouter();

  return (
    <button
      className={`nb-btn nb-btn--${variant}`}
      onClick={() => router.push(href)}
    >
      {icon && <span className="nb-icon">{icon}</span>}
      {label}
    </button>
  );
};

export default NavButton;