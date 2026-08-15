import { IconProps } from './types';

const TableIcon = ({ width = 16, height = 16, className }: IconProps) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <line x1="3"  y1="9"  x2="21" y2="9"/>
    <line x1="3"  y1="15" x2="21" y2="15"/>
    <line x1="9"  y1="3"  x2="9"  y2="21"/>
  </svg>
);

export default TableIcon;