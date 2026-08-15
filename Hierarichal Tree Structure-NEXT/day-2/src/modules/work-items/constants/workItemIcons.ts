import {
  EpicIcon,
  FeatureIcon,
  ProductBacklogItemIcon,
  TaskIcon,
} from '@/assets/icons';
import type { WorkItemType } from '../schemas/workItem.schema';
import type { ComponentType } from 'react';
import type { IconProps } from '@/assets/icons/types';

export const WORK_ITEM_ICONS: Record<WorkItemType, ComponentType<IconProps>> = {
  Epic: EpicIcon,
  Feature: FeatureIcon,
  'Product Backlog Item': ProductBacklogItemIcon,
  Task: TaskIcon,
};