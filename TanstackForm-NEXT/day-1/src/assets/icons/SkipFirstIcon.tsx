import { IconProps } from './types';

const SkipFirstIcon = ({ width = 12, height = 12, className }: IconProps) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <polyline points="11 17 6 12 11 7"/>
    <line x1="18" y1="7" x2="18" y2="17"/>
  </svg>
);

export default SkipFirstIcon;