import type { Row } from '@tanstack/react-table';
import { ExpandArrow } from '@/components/tree-view/ExpandArrow';
import { EMPLOYMENT_LEVEL_ICONS } from '../../../constants/employmentIcons';
import type { EmploymentRecord } from '../../../schemas/employment.schema';

const INDENT_PX_PER_DEPTH = 20;

interface EmploymentCellProps {
  row: Row<EmploymentRecord>;
}

export function EmploymentCell({ row }: EmploymentCellProps) {
  const record = row.original;
  const Icon = EMPLOYMENT_LEVEL_ICONS[record.level];

  return (
    <div className="emp-title-wrapper" style={{ paddingLeft: row.depth * INDENT_PX_PER_DEPTH }}>
      <ExpandArrow
        canExpand={row.getCanExpand()}
        isExpanded={row.getIsExpanded()}
        onToggle={row.getToggleExpandedHandler()}
      />
      <Icon className="emp-title-icon" />
      <span className="emp-title-text">{record.title}</span>
    </div>
  );
}