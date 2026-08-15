import type { IconProps } from './types';

export function EpicIcon({ width = 16, height = 16, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M4 2h8v2h1.5a.5.5 0 0 1 .5.5v1A2.5 2.5 0 0 1 11.5 8H11a3.5 3.5 0 0 1-2.5 3.36V13H10v1H6v-1h1.5v-1.64A3.5 3.5 0 0 1 5 8h-.5A2.5 2.5 0 0 1 2 5.5v-1a.5.5 0 0 1 .5-.5H4V2Zm0 3H3v.5A1.5 1.5 0 0 0 4.5 7H4V5Zm8 0h-1v2h.5A1.5 1.5 0 0 0 13 5.5V5h-1Z"
        fill="#F2A73B"
      />
    </svg>
  );
}