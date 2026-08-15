import type { FieldRowData } from "@/types";

export interface CustomerStat {
  id: string;
  label: string;
  value: number;
}

export const DUMMY_CUSTOMER_STATS: CustomerStat[] = [
  { id: "s1", label: "Machine Battery Level", value: 85.33 },
  { id: "s2", label: "Module Signal Strength", value: 70 },
  { id: "s3", label: "Module Battery Level", value: 90 },
];

export const DUMMY_OWNERSHIP_FIELDS: FieldRowData[] = [
  { id: "o1", label: "Ownership type", value: "Purchase" },
  { id: "o2", label: "Acquisition date", value: "28.01.2022" },
  { id: "o3", label: "Warranty period (in months)", value: "24" },
  { id: "o4", label: "Warranty start", value: "28.01.2022" },
  { id: "o5", label: "Warranty end", value: "28.01.2024" },
  { id: "o6", label: "Depreciation (in years)", value: "6" },
  { id: "o7", label: "Acquisition cost", value: "€ 30000" },
  { id: "o8", label: "Current book value", value: "€ 20416.67" },
];