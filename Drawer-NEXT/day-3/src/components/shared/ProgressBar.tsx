import type { ProgressBarProps } from "@/types";

export function ProgressBar({ label, value, displayValue }: ProgressBarProps) {
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className="progress-bar-row">
      <span className="progress-bar-label">
        {label}: {displayValue ?? `${clampedValue}%`}
      </span>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${clampedValue}%` }} />
      </div>
    </div>
  );
}