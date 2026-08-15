import { UserIcon, TableIcon, CheckIcon } from '@/assets/icons';
import type { EducationLevel } from '../schemas/education.schema';

export const EDUCATION_LEVEL_ICONS: Record<EducationLevel, typeof UserIcon> = {
  Institution: UserIcon,
  Qualification: TableIcon,
  Major: CheckIcon,
};