import type { CustomerTabProps } from "@/types";

const DUMMY_DOCUMENTS = [
  { id: "d1", name: "ID Card.pdf" },
  { id: "d2", name: "Signed Agreement.pdf" },
];

export function CustomerDocumentsTab({ customerId }: CustomerTabProps) {
  return (
    <ul className="customer-documents-tab">
      {DUMMY_DOCUMENTS.map((doc) => (
        <li key={doc.id} className="customer-document-item">
          {doc.name}
        </li>
      ))}
    </ul>
  );
}