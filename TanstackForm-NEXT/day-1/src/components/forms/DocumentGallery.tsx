'use client';

import { DocumentFile, DocumentSlot } from '@/types';
import DocumentGalleryCard from '../cards/DocumentGalleryCard';

interface DocumentGalleryProps {
  documents:    DocumentFile[];
  selectedSlot: DocumentSlot;
  onSelect:     (slot: DocumentSlot) => void;
}

const DocumentGallery = ({ documents, selectedSlot, onSelect }: DocumentGalleryProps) => {
  if (documents.length === 0) {
    return (
      <div className="doc-gallery-empty">
        <p className="doc-gallery-empty-text">No documents uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="doc-gallery-grid">
      {documents.map((doc) => (
        <DocumentGalleryCard
          key={doc.slot}
          doc={doc}
          isActive={doc.slot === selectedSlot}
          onClick={() => onSelect(doc.slot)}
        />
      ))}
    </div>
  );
};

export default DocumentGallery;