import { z } from 'zod';

export const workItemTypeEnum = z.enum([
  'Epic',
  'Feature',
  'Product Backlog Item',
  'Task',
]);

export type WorkItemType = z.infer<typeof workItemTypeEnum>;

export type WorkItem = {
  id: string;
  order: string;
  type: WorkItemType;
  title: string;
  children?: WorkItem[];
};

// z.lazy is required here because WorkItem is a self-referencing (recursive) type
export const workItemSchema: z.ZodType<WorkItem> = z.lazy(() =>
  z.object({
    id: z.string(),
    order: z.string(),
    type: workItemTypeEnum,
    title: z.string(),
    children: z.array(workItemSchema).optional(),
  })
);

export const workItemsSchema = z.array(workItemSchema);
