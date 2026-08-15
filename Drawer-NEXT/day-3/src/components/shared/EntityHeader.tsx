import type { EntityHeaderProps } from "@/types";

export function EntityHeader({ iconSrc, title, serialNumber }: EntityHeaderProps) {
  return (
    <div className="entity-header">
      <div className="entity-header-icon">
        {iconSrc ? (
          <img src={iconSrc} alt="" className="entity-header-icon-img" />
        ) : (
          <span className="entity-header-icon-placeholder" />
        )}
      </div>
      <div className="entity-header-text">
        <h2 className="entity-header-title">{title}</h2>
        <span className="entity-header-serial">#{serialNumber}</span>
      </div>
    </div>
  );
}