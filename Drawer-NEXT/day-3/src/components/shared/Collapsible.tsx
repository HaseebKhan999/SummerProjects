"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/assets/icons";
import type { CollapsibleProps } from "@/types";

export function Collapsible({
  title,
  children,
  defaultOpen = true,
}: CollapsibleProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="collapsible">
      <button
        type="button"
        className="collapsible-header"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className="collapsible-title">{title}</span>
        <span className={`collapsible-chevron ${isOpen ? "collapsible-chevron--open" : ""}`}>
          <ChevronDownIcon />
        </span>
      </button>
      {isOpen && <div className="collapsible-content">{children}</div>}
    </div>
  );
}