"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/assets/icons";
import type { DrawerProps } from "@/types";

export function Drawer({
  isOpen,
  onClose,
  children,
  side = "right",
  minWidth = 640,
  maxWidthPercent = 85,
  defaultWidthPercent = 80,
  resizable = false,
}: DrawerProps) {
  const [width, setWidth] = useState(minWidth);
  const isDragging = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const initialWidth = (defaultWidthPercent / 100) * window.innerWidth;
    setWidth(Math.max(initialWidth, minWidth));
  }, [defaultWidthPercent, minWidth]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!resizable) return;

    function handleMouseMove(e: MouseEvent) {
      if (!isDragging.current) return;

      const maxWidthPx = (maxWidthPercent / 100) * window.innerWidth;
      const proposedWidth =
        side === "right" ? window.innerWidth - e.clientX : e.clientX;

      const clampedWidth = Math.min(
        Math.max(proposedWidth, minWidth),
        maxWidthPx
      );

      setWidth(clampedWidth);
    }

    function handleMouseUp() {
      isDragging.current = false;
    }

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [resizable, side, minWidth, maxWidthPercent]);

  if (!isOpen) return null;

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  function handleResizeStart() {
    isDragging.current = true;
  }

  return (
    <div className="drawer-overlay" onMouseDown={handleOverlayClick}>
      <div
        className={`drawer-panel drawer-panel--${side}`}
        style={{ width: `${width}px` }}
        role="dialog"
        aria-modal="true"
      >
        {resizable && (
          <div
            className={`drawer-resize-handle drawer-resize-handle--${side}`}
            onMouseDown={handleResizeStart}
          >
            <span className="drawer-resize-grip" />
          </div>
        )}

        <button
          type="button"
          className={`drawer-close-btn drawer-close-btn--${side}`}
          onClick={onClose}
          aria-label="Close drawer"
        >
          <CloseIcon />
        </button>

        <div className="drawer-body">{children}</div>
      </div>
    </div>
  );
}