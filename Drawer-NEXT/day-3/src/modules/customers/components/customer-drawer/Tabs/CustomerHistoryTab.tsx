import type { CustomerTabProps } from "@/types";
import { EntityHeader } from "@/components/shared/EntityHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FieldRowList } from "@/components/shared/FieldRowList";
import { Collapsible } from "@/components/shared/Collapsible";
import { QRSection } from "@/components/shared/QRSection";
import { MapView } from "@/components/shared/MapView";
import {
  DUMMY_ASSET_FIELDS,
  DUMMY_ASSET_HEADER,
} from "@/modules/customers/constants/customerAsset.data";
import { QR_SECTION_COPY } from "@/config/qrSectionCopy";
export function CustomerHistoryTab({ customerId }: CustomerTabProps) {
  return (
    <div className="customer-history-tab">
      <div className="customer-history-top">
        <div className="customer-history-main">
          <EntityHeader
            title={DUMMY_ASSET_HEADER.title}
            serialNumber={DUMMY_ASSET_HEADER.serialNumber}
          />
          <SectionHeading title="General information" />
          <FieldRowList fields={DUMMY_ASSET_FIELDS} maxWidth={420} centered />
        </div>

        <div className="customer-history-map">
          <MapView address={DUMMY_ASSET_HEADER.siteAddress} />
        </div>
      </div>

      <div className="customer-history-full-width">
        <Collapsible
          title={`Operating costs - ${DUMMY_ASSET_HEADER.operatingCost}`}
        >
          <p className="customer-history-placeholder">
            Operating cost details go here.
          </p>
        </Collapsible>

        <Collapsible title="QR Code">
          <QRSection
            questionText={QR_SECTION_COPY.questionText}
            descriptionLines={QR_SECTION_COPY.descriptionLines}
            downloadUrl="#"
          />
        </Collapsible>
      </div>
    </div>
  );
}
