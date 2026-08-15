'use client';

import { ActionButtonsProps, TableId } from '@/types';
import { EyeIcon, EditIcon, TrashIcon } from '@/assets/icons';

const ActionButtons = <T extends { id: TableId }>({
  record,
  onView,
  onEdit,
  onDelete,
}: ActionButtonsProps<T>) => {
  if (!onView && !onEdit && !onDelete) return <td className="ct-td" />;

  return (
    <td className="ct-td">
      <div className="ct-actions">

        {onView && (
          <div className="ct-btn-wrapper">
            <button
              className="ct-icon-btn ct-icon-btn--view"
              onClick={() => onView(record)}
              aria-label="View record"
            >
              <EyeIcon />
            </button>
            <span className="ct-tooltip">View</span>
          </div>
        )}

        {onEdit && (
          <div className="ct-btn-wrapper">
            <button
              className="ct-icon-btn ct-icon-btn--edit"
              onClick={() => onEdit(record)}
              aria-label="Edit record"
            >
              <EditIcon />
            </button>
            <span className="ct-tooltip">Edit</span>
          </div>
        )}

        {onDelete && (
          <div className="ct-btn-wrapper">
            <button
              className="ct-icon-btn ct-icon-btn--delete"
              onClick={() => onDelete(record.id)}
              aria-label="Delete record"
            >
              <TrashIcon />
            </button>
            <span className="ct-tooltip">Delete</span>
          </div>
        )}

      </div>
    </td>
  );
};

export default ActionButtons;