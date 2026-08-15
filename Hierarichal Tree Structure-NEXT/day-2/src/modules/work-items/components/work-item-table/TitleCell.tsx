import type { Row } from '@tanstack/react-table';
import { ExpandArrow } from '@/components/tree-view/ExpandArrow';
import { WORK_ITEM_ICONS } from '../../constants/workItemIcons';
import type { WorkItem } from '../../schemas/workItem.schema';

const INDENT_PX_PER_DEPTH = 20;

interface TitleCellProps {
  row: Row<WorkItem>;
}

export function TitleCell({ row }: TitleCellProps) {
  const workItem = row.original;
  const Icon = WORK_ITEM_ICONS[workItem.type];

  return (
    <div className="wi-title-wrapper" style={{ paddingLeft: row.depth * INDENT_PX_PER_DEPTH }}>
      <ExpandArrow
        canExpand={row.getCanExpand()}
        isExpanded={row.getIsExpanded()}
        onToggle={row.getToggleExpandedHandler()}
      />
      <Icon className="wi-title-icon" />
      <span className="wi-title-text">{workItem.title}</span>
    </div>
  );
}