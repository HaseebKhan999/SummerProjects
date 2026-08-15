import { IconProps } from './types';

const ChevronLeftIcon = ({ width = 12, height = 12, className }: IconProps) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

export default ChevronLeftIcon;