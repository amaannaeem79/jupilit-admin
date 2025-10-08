export type { Story, StoryListItem, StoryStatistics } from 'src/shared/backend-types';

export { StoryCategory, StoryStatus, StoryAccessLevel, AgeGroup } from 'src/shared/backend-types';

// Frontend-specific story filter types
export interface StoryFilters {
  search: string;
  category: string;
  ageGroup: string;
  accessLevel: string;
  status: string;
}
