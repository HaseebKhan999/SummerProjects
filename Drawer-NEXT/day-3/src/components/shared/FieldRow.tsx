import type { FieldRowProps } from "@/types";

export function FieldRow({ label, value, variant = "grid" }: FieldRowProps) {
  return (
    <div className={`field-row field-row--${variant}`}>
      <span className="field-row-label">{label}:</span>
      <span className="field-row-value">{value}</span>
    </div>
  );
}