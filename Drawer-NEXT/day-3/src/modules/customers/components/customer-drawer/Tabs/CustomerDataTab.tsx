import type { CustomerTabProps } from "@/types";
import { Collapsible } from "@/components/shared/Collapsible";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { DUMMY_CUSTOMER_STATS } from "@/modules/customers/constants/customerStats.data";

export function CustomerDataTab({ customerId }: CustomerTabProps) {
  return (
    <div className="customer-data-tab">
      <Collapsible title="Statistics">
        {DUMMY_CUSTOMER_STATS.map((stat) => (
          <ProgressBar key={stat.id} label={stat.label} value={stat.value} />
        ))}
      </Collapsible>
    </div>
  );
}