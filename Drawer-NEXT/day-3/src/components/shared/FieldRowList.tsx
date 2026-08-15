import type { FieldRowListProps } from "@/types";

export function FieldRowList({ fields, maxWidth, centered = false, variant = "grid" }: FieldRowListProps) {
  if (variant === "inline") {
    return (
      <div
        className="field-row-list field-row-list--inline"
        style={{
          maxWidth: maxWidth ? `${maxWidth}px` : undefined,
          margin: centered ? "0 auto" : undefined,
        }}
      >
        {fields.map((field) => (
          <div key={field.id} className="field-row-inline-item">
            <span className="field-row-label">{field.label}:</span>
            <span className="field-row-value">{field.value}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="field-row-list"
      style={{
        maxWidth: maxWidth ? `${maxWidth}px` : undefined,
        margin: centered ? "0 auto" : undefined,
      }}
    >
      {fields.map((field) => (
        <div key={field.id} className="field-row">
          <span className="field-row-label">{field.label}:</span>
          <span className="field-row-value">{field.value}</span>
        </div>
      ))}
    </div>
  );
}