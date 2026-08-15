import { IconProps } from './types';

const SkipLastIcon = ({ width = 12, height = 12, className }: IconProps) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <polyline points="13 17 18 12 13 7"/>
    <line x1="6" y1="7" x2="6" y2="17"/>
  </svg>
);

export default SkipLastIcon;