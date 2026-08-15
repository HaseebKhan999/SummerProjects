import type { CustomerTabProps } from "@/types";
import { Collapsible } from "@/components/shared/Collapsible";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { FieldRowList } from "@/components/shared/FieldRowList";
import { QRSection } from "@/components/shared/QRSection";
import {
  DUMMY_CUSTOMER_STATS,
  DUMMY_OWNERSHIP_FIELDS,
} from "@/modules/customers/constants/customerOverview.data";
import { QR_SECTION_COPY } from "@/config/qrSectionCopy";

export function CustomerOverviewTab({ customerId }: CustomerTabProps) {
  return (
    <div className="customer-overview-tab">
      {DUMMY_CUSTOMER_STATS.map((stat) => (
        <ProgressBar key={stat.id} label={stat.label} value={stat.value} />
      ))}

      <Collapsible title="Ownership type">
        <FieldRowList fields={DUMMY_OWNERSHIP_FIELDS} maxWidth={420} centered variant="inline" />
      </Collapsible>

      <Collapsible title="Statistics" defaultOpen={false}>
        <p className="customer-history-placeholder">Statistics content goes here.</p>
      </Collapsible>

      <Collapsible title="QR Code">
        <QRSection
          questionText={QR_SECTION_COPY.questionText}
          descriptionLines={QR_SECTION_COPY.descriptionLines}
        />
      </Collapsible>
    </div>
  );
}