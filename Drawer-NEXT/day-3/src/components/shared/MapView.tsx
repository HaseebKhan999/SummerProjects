import type { MapViewProps } from "@/types";

export function MapView({ address }: MapViewProps) {
  return (
    <div className="map-view-placeholder">
      {address ?? "Map placeholder"}
    </div>
  );
}