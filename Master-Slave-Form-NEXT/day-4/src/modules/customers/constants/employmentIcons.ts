import { UserIcon, TableIcon, CalendarIcon } from '@/assets/icons';
import type { EmploymentLevel } from '../schemas/employment.schema';

export const EMPLOYMENT_LEVEL_ICONS: Record<EmploymentLevel, typeof UserIcon> = {
  Organization: UserIcon,
  Position: TableIcon,
  'Assignment Period': CalendarIcon,
};