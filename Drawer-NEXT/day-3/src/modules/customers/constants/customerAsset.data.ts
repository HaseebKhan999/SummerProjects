import type { FieldRowData } from "@/types";

export interface CustomerAssetHeader {
  title: string;
  serialNumber: string;
  siteAddress: string;
  operatingCost: string;
}

export const DUMMY_ASSET_HEADER: CustomerAssetHeader = {
  title: "Kärcher CoffeeCup",
  serialNumber: "1306811",
  siteAddress: "Fernández 1950",
  operatingCost: "€ 0.00",
};

export const DUMMY_ASSET_FIELDS: FieldRowData[] = [
  { id: "a1", label: "Category", value: "Cups" },
  { id: "a2", label: "Assigned to", value: "Chain Store Headquarter Grupo OL" },
  { id: "a3", label: "Asset ID", value: "1306811" },
  { id: "a4", label: "License start", value: "15.12.2023" },
  { id: "a5", label: "Site", value: "Grupo OL" },
  { id: "a6", label: "Site address", value: "Fernández 1950" },
  { id: "a7", label: "Asset availability", value: "Ready-to-use" },
  { id: "a7", label: "Asset availability", value: "Ready-to-use" }
];