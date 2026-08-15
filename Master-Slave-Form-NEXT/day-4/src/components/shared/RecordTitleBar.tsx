'use client';

import { ChevronDownIcon, PinIcon } from '@/assets/icons';
import { RecordTitleBarProps } from '@/types';

export const RecordTitleBar = ({
  recordNumber,
  recordLabel,
  entityId,
  entityName,
  isPinned = false,
  onPinToggle,
  isExpanded,
  onDropdownClick,
}: RecordTitleBarProps) => {
  return (
    <div className="record-title-bar">
      <div className="record-title-bar__title-group">
        <h1 className="record-title-bar__title">
          {recordNumber !== undefined && (
            <>
              <span className="record-title-bar__number">{recordNumber}</span>
              <span className="record-title-bar__separator">-</span>
            </>
          )}
          <span className="record-title-bar__label">{recordLabel}</span>
          <span className="record-title-bar__separator">-</span>
          <span className="record-title-bar__entity-id">{entityId}</span>
          <span className="record-title-bar__entity-name">{entityName}</span>
        </h1>

        <button
          type="button"
          className="record-title-bar__dropdown-trigger"
          onClick={onDropdownClick}
          aria-label={isExpanded ? 'Collapse' : 'Expand'}
        >
          <ChevronDownIcon
            className={`record-title-bar__chevron ${
              isExpanded === false ? 'record-title-bar__chevron--collapsed' : ''
            }`}
          />
        </button>

        {/* <button
          type="button"
          className={`record-title-bar__pin ${
            isPinned ? 'record-title-bar__pin--active' : ''
          }`}
          onClick={onPinToggle}
          aria-label={isPinned ? 'Unpin record' : 'Pin record'}
        >
          <PinIcon width={16} height={16} />
        </button> */}
      </div>
    </div>
  );
};