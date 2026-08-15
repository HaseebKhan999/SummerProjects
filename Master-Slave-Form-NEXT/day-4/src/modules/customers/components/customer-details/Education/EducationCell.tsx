import type { Row } from '@tanstack/react-table';
import { ExpandArrow } from '@/components/tree-view/ExpandArrow';
import { EDUCATION_LEVEL_ICONS } from '../../../constants/educationIcons';
import type { EducationRecord } from '../../../schemas/education.schema';

const INDENT_PX_PER_DEPTH = 20;

interface EducationCellProps {
  row: Row<EducationRecord>;
}

export function EducationCell({ row }: EducationCellProps) {
  const record = row.original;
  const Icon = EDUCATION_LEVEL_ICONS[record.level];

  return (
    <div className="edu-title-wrapper" style={{ paddingLeft: row.depth * INDENT_PX_PER_DEPTH }}>
      <ExpandArrow
        canExpand={row.getCanExpand()}
        isExpanded={row.getIsExpanded()}
        onToggle={row.getToggleExpandedHandler()}
      />
      <Icon className="edu-title-icon" />
      <span className="edu-title-text">{record.title}</span>
    </div>
  );
}