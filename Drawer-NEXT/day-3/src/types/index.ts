import type { ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";


// ─── Drawer ───────────────────────────────────────────────
export type DrawerSide = "left" | "right";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: DrawerSide;
  minWidth?: number;
  maxWidthPercent?: number;
  title?: string;
  resizable?: boolean;
}

// ─── Tabs ─────────────────────────────────────────────────
export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultActiveTab?: string;
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}


// ─── Data Table ─────────────────────────────────────────
export interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T, any>[];
}

// ─── Customer Drawer Tabs ───────────────────────────────
export interface CustomerTabProps {
  customerId: string;
}

// ─── Confirm Dialog ─────────────────────────────────────
export interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "default";
  onConfirm: () => void;
  onCancel: () => void;
}
// ─── Collapsible ────────────────────────────────────────
export interface CollapsibleProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

// ─── Drawer (updated) ───────────────────────────────────
export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: DrawerSide;
  minWidth?: number;
  maxWidthPercent?: number;
  defaultWidthPercent?: number;
  resizable?: boolean;
}
// ─── Progress Bar ───────────────────────────────────────
export interface ProgressBarProps {
  label: string;
  value: number;
  displayValue?: string;
}

// ─── Entity Header ──────────────────────────────────────
export interface EntityHeaderProps {
  iconSrc?: string;
  title: string;
  serialNumber: string;
}

// ─── Section Heading ─────────────────────────────────────
export interface SectionHeadingProps {
  title: string;
}

// ─── Field Row ───────────────────────────────────────────
export interface FieldRowProps {
  label: string;
  value: string;
  variant?: "grid" | "inline";
}

// ─── Field Row List ─────────────────────────────────────
export interface FieldRowData {
  id: string;
  label: string;
  value: string;
}

export interface FieldRowListProps {
  fields: FieldRowData[];
  maxWidth?: number;
  centered?: boolean;
  variant?: "grid" | "inline";
}

// ─── QR Section ──────────────────────────────────────────
export interface QRSectionProps {
  questionText: string;
  descriptionLines: string[];
  downloadUrl?: string;
}

// ─── Map View ────────────────────────────────────────────
export interface MapViewProps {
  address?: string;
  latitude?: number;
  longitude?: number;
}