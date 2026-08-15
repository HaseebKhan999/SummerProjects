import type { QRSectionProps } from "@/types";

export function QRSection({ questionText, descriptionLines, downloadUrl }: QRSectionProps) {
  return (
    <div className="customer-qr-section">
      <div className="customer-qr-placeholder" aria-label="QR code placeholder" />
      <div className="customer-qr-info">
        <p className="customer-qr-question">{questionText}</p>
        {descriptionLines.map((line, idx) => (
          <p key={idx} className="customer-qr-description">
            {line}
          </p>
        ))}
        {downloadUrl && (
          <a href={downloadUrl} className="customer-qr-download-link">
            Download QR code file
          </a>
        )}
      </div>
    </div>
  );
}