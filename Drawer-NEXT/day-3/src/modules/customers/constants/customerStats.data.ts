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