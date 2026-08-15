'use client';

import { useRef, useState }  from 'react';
import { DocumentFile, DocumentSlot } from '@/types';
import { documentFileSchema }    from '@/modules/customers/schemas/customerDocumentsSchema';
import { DOCUMENT_SLOT_CONFIGS } from '@/modules/customers/constants';
import { WarningIcon, CheckIcon, EyeIcon, EditIcon, TrashIcon } from '@/assets/icons';
import Dropdown from '@/components/forms/Dropdown';

// ── Preview Card ──────────────────────────────────────────────────────

interface PreviewCardProps {
  pendingFile: File | null;
  pendingUrl:  string | null;
  uploadedDoc: DocumentFile | undefined;
}

const PreviewCard = ({ pendingFile, pendingUrl, uploadedDoc }: PreviewCardProps) => {
  const showPending  = pendingFile && pendingUrl;
  const showUploaded = !showPending && uploadedDoc;
  const isPdf = (file: File) => file.type === 'application/pdf';

  if (showPending) {
    return (
      <div className="doc-preview-card">
        <div className="doc-preview-media">
          {isPdf(pendingFile) ? (
            <iframe src={pendingUrl} className="doc-preview-iframe" title="pending preview" />
          ) : (
            <img src={pendingUrl} alt="pending preview" className="doc-preview-img" />
          )}
        </div>
        <p className="doc-preview-caption doc-preview-caption--pending">
          Preview — not yet uploaded
        </p>
      </div>
    );
  }

  if (showUploaded) {
    const uploaded = uploadedDoc!;
    return (
      <div className="doc-preview-card">
        <div className="doc-preview-media">
          {isPdf(uploaded.file) ? (
            <iframe src={uploaded.url} className="doc-preview-iframe" title={uploaded.title} />
          ) : (
            <img src={uploaded.url} alt={uploaded.title} className="doc-preview-img" />
          )}
        </div>
        <p className="doc-preview-caption doc-preview-caption--uploaded">
          <CheckIcon width={13} height={13} /> Uploaded: {uploaded.title}
        </p>
      </div>
    );
  }

  return (
    <div className="doc-preview-card doc-preview-card--empty">
      <div className="doc-preview-empty-icon">📄</div>
      <p className="doc-preview-empty-text">Please select a document type and upload a file</p>
    </div>
  );
};

// ── Upload Controls ───────────────────────────────────────────────────

interface UploadControlsProps {
  selectedSlot:    DocumentSlot;
  uploadedDoc:     DocumentFile | undefined;
  onAdd:           (doc: DocumentFile) => void;
  onRemove:        (slot: DocumentSlot) => void;
  onPendingChange: (file: File | null, url: string | null) => void;
  readOnly?:       boolean;
  fileError:       string;
  setFileError:    (err: string) => void;
}

const UploadControls = ({
  selectedSlot,
  uploadedDoc,
  onAdd,
  onRemove,
  onPendingChange,
  readOnly,
  fileError,
  setFileError,
}: UploadControlsProps) => {
  const fileInputRef                  = useRef<HTMLInputElement>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [pendingUrl,  setPendingUrl]  = useState<string | null>(null);

  const config = DOCUMENT_SLOT_CONFIGS.find((c) => c.slot === selectedSlot)!;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const result = documentFileSchema.safeParse({ title: config.label, file });
    if (!result.success) {
      const err = result.error.errors.find((e) => e.path[0] === 'file');
      setFileError(err?.message ?? 'Invalid file');
      return;
    }

    setFileError('');
    if (pendingUrl) URL.revokeObjectURL(pendingUrl);
    const url = URL.createObjectURL(file);
    setPendingFile(file);
    setPendingUrl(url);
    onPendingChange(file, url);
  };

  const handleUpload = () => {
    if (!pendingFile || !pendingUrl) return;
    onAdd({ slot: selectedSlot, title: config.label, file: pendingFile, url: pendingUrl });
    setPendingFile(null);
    setPendingUrl(null);
    onPendingChange(null, null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDiscard = () => {
    if (pendingUrl) URL.revokeObjectURL(pendingUrl);
    setPendingFile(null);
    setPendingUrl(null);
    onPendingChange(null, null);
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemove = () => {
    onRemove(selectedSlot);
    handleDiscard();
  };

  if (readOnly) return null;

  return (
    <div className="doc-upload-controls">
      <div className="doc-upload-file-row">
        <label className="doc-slot-file-label">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,image/jpeg,image/jpg,image/png,image/webp"
            className="doc-slot-file-input"
            onChange={handleFileChange}
          />
          <span className="doc-slot-file-btn">Choose File</span>
        </label>
        <span className="doc-upload-filename">
          {pendingFile
            ? pendingFile.name
            : uploadedDoc
            ? uploadedDoc.file.name
            : 'No file chosen'}
        </span>
        <span className="doc-slot-file-hint">PDF, JPG, PNG, WEBP · Max 5MB</span>
      </div>

      {fileError && (
        <p className="field-error"><WarningIcon />{fileError}</p>
      )}

      <div className="doc-upload-actions">
        <button
          className="doc-upload-btn doc-upload-btn--upload"
          onClick={handleUpload}
          disabled={!pendingFile}
        >
          Upload
        </button>
        {pendingFile && (
          <button
            className="doc-upload-btn doc-upload-btn--discard"
            onClick={handleDiscard}
          >
            Discard
          </button>
        )}
        {uploadedDoc && !pendingFile && (
          <button
            className="doc-upload-btn doc-upload-btn--remove"
            onClick={handleRemove}
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
};

// ── Documents Table ───────────────────────────────────────────────────

interface DocumentsTableProps {
  documents:    DocumentFile[];
  selectedSlot: DocumentSlot;
  onView:       (slot: DocumentSlot) => void;
  onEdit:       (slot: DocumentSlot) => void;
  onDelete:     (slot: DocumentSlot) => void;
  readOnly?:    boolean;
}

const DocumentsTable = ({
  documents,
  selectedSlot,
  onView,
  onEdit,
  onDelete,
  readOnly,
}: DocumentsTableProps) => {
  return (
    <div className="doc-table-wrapper">
      <div className="doc-table-container">
        <table className="doc-table">
          <thead className="doc-table-thead">
            <tr>
              <th className="doc-table-th doc-table-th--sr">Sr#</th>
              <th className="doc-table-th">Document Name</th>
              <th className="doc-table-th">File Name</th>
              {!readOnly && (
                <th className="doc-table-th doc-table-th--actions">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {DOCUMENT_SLOT_CONFIGS.map((config, index) => {
              const doc        = documents.find((d) => d.slot === config.slot);
              const isUploaded = !!doc;
              const isSelected = config.slot === selectedSlot;

              return (
                <tr
                  key={config.slot}
                  className={`doc-table-row ${isSelected ? 'doc-table-row--selected' : ''}`}
                >
                  <td className="doc-table-td doc-table-td--sr">
                    {index + 1}
                  </td>
                  <td className="doc-table-td doc-table-td--name">
                    <span className="doc-table-doc-name">{config.label}</span>
                    {isUploaded && (
                      <span className="doc-table-uploaded-badge">
                        <CheckIcon width={11} height={11} /> Uploaded
                      </span>
                    )}
                  </td>
                  <td className="doc-table-td doc-table-td--file">
                    {doc ? (
                      <span className="doc-table-filename">{doc.file.name}</span>
                    ) : (
                      <span className="doc-table-no-file">—</span>
                    )}
                  </td>
                  {!readOnly && (
                    <td className="doc-table-td doc-table-td--actions">
                      <div className="ct-actions">
                        {isUploaded && (
                          <div className="ct-btn-wrapper">
                            <button
                              className="ct-icon-btn ct-icon-btn--view"
                              onClick={() => onView(config.slot)}
                            >
                              <EyeIcon width={14} height={14} />
                            </button>
                            <span className="ct-tooltip">View</span>
                          </div>
                        )}
                        <div className="ct-btn-wrapper">
                          <button
                            className="ct-icon-btn ct-icon-btn--edit"
                            onClick={() => onEdit(config.slot)}
                          >
                            <EditIcon width={14} height={14} />
                          </button>
                          <span className="ct-tooltip">
                            {isUploaded ? 'Replace' : 'Upload'}
                          </span>
                        </div>
                        {isUploaded && (
                          <div className="ct-btn-wrapper">
                            <button
                              className="ct-icon-btn ct-icon-btn--delete"
                              onClick={() => onDelete(config.slot)}
                            >
                              <TrashIcon width={14} height={14} />
                            </button>
                            <span className="ct-tooltip">Delete</span>
                          </div>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ── Main DocumentsForm ────────────────────────────────────────────────

interface DocumentsFormProps {
  documents: DocumentFile[];
  onAdd:     (doc: DocumentFile) => void;
  onRemove:  (slot: DocumentSlot) => void;
  readOnly?: boolean;
}

const DocumentsForm = ({ documents, onAdd, onRemove, readOnly }: DocumentsFormProps) => {
  const [selectedSlot, setSelectedSlot] = useState<DocumentSlot>(
    DOCUMENT_SLOT_CONFIGS[0].slot
  );
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [pendingUrl,  setPendingUrl]  = useState<string | null>(null);
  const [fileError,   setFileError]   = useState('');

  const dropdownOptions = DOCUMENT_SLOT_CONFIGS.map((config) => {
    const isUploaded = documents.some((d) => d.slot === config.slot);
    return {
      value: config.slot,
      label: isUploaded ? `✓ ${config.label}` : config.label,
    };
  });

  const handleSlotChange = (val: string) => {
    if (pendingUrl) URL.revokeObjectURL(pendingUrl);
    setPendingFile(null);
    setPendingUrl(null);
    setFileError('');
    setSelectedSlot(val as DocumentSlot);
  };

  const handleView = (slot: DocumentSlot) => {
    if (pendingUrl) URL.revokeObjectURL(pendingUrl);
    setPendingFile(null);
    setPendingUrl(null);
    setFileError('');
    setSelectedSlot(slot);
  };

  const handleEdit = (slot: DocumentSlot) => {
    if (pendingUrl) URL.revokeObjectURL(pendingUrl);
    setPendingFile(null);
    setPendingUrl(null);
    setFileError('');
    setSelectedSlot(slot);
  };

  const handleDelete = (slot: DocumentSlot) => {
    onRemove(slot);
    if (selectedSlot === slot) {
      setPendingFile(null);
      setPendingUrl(null);
      setFileError('');
    }
  };

  const uploadedDoc    = documents.find((d) => d.slot === selectedSlot);
  const selectedConfig = DOCUMENT_SLOT_CONFIGS.find((c) => c.slot === selectedSlot)!;

  const uploadedCount = documents.length;
  const totalCount    = DOCUMENT_SLOT_CONFIGS.length;
  const missingCount  = totalCount - uploadedCount;

  return (
    <div className="documents-form">

      {/* Progress summary */}
      <div className="doc-progress-bar-wrapper">
        <div className="doc-progress-summary">
          <span className="doc-progress-text">
            {uploadedCount} of {totalCount} documents uploaded
          </span>
          {missingCount > 0 && (
            <span className="doc-progress-missing">
              {missingCount} remaining
            </span>
          )}
        </div>
        <div className="doc-progress-track">
          <div
            className="doc-progress-fill"
            style={{ width: `${(uploadedCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* Main layout */}
      <div className="doc-main-layout">
        <PreviewCard
          pendingFile={pendingFile}
          pendingUrl={pendingUrl}
          uploadedDoc={uploadedDoc}
        />

        <div className="doc-controls-section">
          <Dropdown
            label="Document Type"
            id="documentType"
            value={selectedSlot}
            onChange={handleSlotChange}
            options={dropdownOptions}
            disabled={readOnly}
          />

          <p className="doc-slot-desc">{selectedConfig.description}</p>

          <UploadControls
            selectedSlot={selectedSlot}
            uploadedDoc={uploadedDoc}
            onAdd={onAdd}
            onRemove={onRemove}
            onPendingChange={(f, u) => { setPendingFile(f); setPendingUrl(u); }}
            readOnly={readOnly}
            fileError={fileError}
            setFileError={setFileError}
          />
        </div>
      </div>

      {/* Documents table */}
      <DocumentsTable
        documents={documents}
        selectedSlot={selectedSlot}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        readOnly={readOnly}
      />

    </div>
  );
};

export default DocumentsForm;