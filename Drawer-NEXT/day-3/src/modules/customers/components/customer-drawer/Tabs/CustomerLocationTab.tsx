import type { CustomerTabProps } from "@/types";

export function CustomerLocationTab({ customerId }: CustomerTabProps) {
  return (
    <div className="customer-location-tab">
      <p className="customer-location-placeholder">
        Map / address details will go here.
      </p>
    </div>
  );
}