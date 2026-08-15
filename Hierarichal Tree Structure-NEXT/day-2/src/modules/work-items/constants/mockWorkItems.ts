import { WorkItem } from '../schemas/workItem.schema';

export const mockWorkItems: WorkItem[] = [
  {
    id: '1',
    order: '1',
    type: 'Epic',
    title: 'Data & AI Harmony Discovery',
    children: [
      {
        id: '1.0',
        order: '',
        type: 'Feature',
        title: '1.0 - D&AI Discover',
        children: [
          {
            id: '1.2',
            order: '',
            type: 'Product Backlog Item',
            title:
              '1.2 - D&AI Discover: Content Inventory Management - EKTASP KM platform',
          },
          {
            id: '1.3',
            order: '',
            type: 'Product Backlog Item',
            title:
              '1.3 - D&AI Discover: Content Inventory Management - Current User Adoption Statistics of EKTASP platform',
            children: [
              {
                id: '1.3.1',
                order: '',
                type: 'Task',
                title: '1.3.1 Get the list of only all EKTASP websites',
              },
              {
                id: '1.3.2',
                order: '',
                type: 'Task',
                title:
                  "1.3.2 Feedback on usage from KM's - Get the list of user statistics for last 2 years",
              },
              {
                id: '1.3.3',
                order: '',
                type: 'Task',
                title: '1.3.3 Get the list of metadata for each website',
              },
              {
                id: '1.3.4',
                order: '',
                type: 'Task',
                title:
                  '1.3.4 Converge and create heatmap which illustrates both user perspective and usage statistics',
              },
            ],
          },
          {
            id: '1.4',
            order: '',
            type: 'Product Backlog Item',
            title:
              '1.4 - D&AI Discover: Content Inventory Management - Relevant Projects',
            children: [
              {
                id: '1.4.1',
                order: '',
                type: 'Task',
                title:
                  '1.4.1 Align with stakeholders and identify KM relevant ongoing or planned projects that have the same concern',
              },
              {
                id: '1.4.2',
                order: '',
                type: 'Task',
                title:
                  '1.4.2 Review those projects and identify any possible dependencies, overlap or two-way impact',
              },
              {
                id: '1.4.3',
                order: '',
                type: 'Task',
                title:
                  '1.4.3 Discuss the impact with decision makers and agree on a clear action of collaboration (if any)',
              },
            ],
          },
        ],
      },
    ],
  },
];
