'use client';

import { DocumentFile } from '@/types';

interface DocumentGalleryCardProps {
  doc:      DocumentFile;
  isActive: boolean;
  onClick:  () => void;
}

const DocumentGalleryCard = ({ doc, isActive, onClick }: DocumentGalleryCardProps) => {
  const isPdf = doc.file.type === 'application/pdf';

  return (
    <button
      className={`doc-gallery-card ${isActive ? 'doc-gallery-card--active' : ''}`}
      onClick={onClick}
      type="button"
    >
      <div className="doc-gallery-card-media">
        {isPdf ? (
          <iframe src={doc.url} className="doc-gallery-card-iframe" title={doc.title} />
        ) : (
          <img src={doc.url} alt={doc.title} className="doc-gallery-card-img" />
        )}
      </div>
      <div className="doc-gallery-card-footer">
        <span className="doc-gallery-card-title">{doc.title}</span>
        <span className="doc-gallery-card-filename">{doc.file.name}</span>
      </div>
    </button>
  );
};

export default DocumentGalleryCard;