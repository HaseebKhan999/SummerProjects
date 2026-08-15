import { IconProps } from './types';

const PinIcon = ({ width = 16, height = 16, className }: IconProps) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none"
    className={className}
  >
    <path
      d="M14 2l8 8-4 1-4 4v6l-2-2-2-2H4l4-4-1-4z"
      fill="none"
    />
    <path
      d="M9 4.5l10.5 10.5-2.5 2.5-3-3-6.5 6.5v-3l6.5-6.5-3-3z"
      fill="currentColor"
    />
  </svg>
);

export default PinIcon;