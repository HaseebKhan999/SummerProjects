import { IconProps } from './types';

const ChevronDownIcon = ({ width = 12, height = 8, className }: IconProps) => (
  <svg width={width} height={height} viewBox="0 0 12 8" fill="none"
    className={className}
  >
    <path d="M6 8L0 0H12L6 8Z" fill="currentColor"/>
  </svg>
);

export default ChevronDownIcon;