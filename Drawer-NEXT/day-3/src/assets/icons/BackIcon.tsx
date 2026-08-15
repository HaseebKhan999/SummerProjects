import { IconProps } from './types';

const BackIcon = ({ width = 14, height = 14, className }: IconProps) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

export default BackIcon;