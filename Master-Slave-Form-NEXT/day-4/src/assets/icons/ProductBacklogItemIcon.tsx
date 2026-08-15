import type { IconProps } from './types';

export function ProductBacklogItemIcon({ width = 16, height = 16, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="3" y="1.5" width="10" height="13" rx="1" fill="#F5D9A8" stroke="#EB9C2B" strokeWidth="1" />
      <rect x="5" y="4" width="6" height="1" fill="#EB9C2B" />
      <rect x="5" y="6.5" width="6" height="1" fill="#EB9C2B" />
      <rect x="5" y="9" width="4" height="1" fill="#EB9C2B" />
    </svg>
  );
}import type { IconProps } from './types';

