export type {
  Story,
  StoryListItem,
  StoryStatistics,
  StoryImage,
  StoryQuiz,
} from 'src/shared/backend-types';

export {
  StoryCategory,
  StoryStatus,
  StoryAccessLevel,
  AgeGroup,
  ImagePosition,
  CorrectAnswer,
} from 'src/shared/backend-types';

// Frontend-specific story filter types
export interface StoryFilters {
  search: string;
  ageGroup: string;
  accessLevel: string;
  status: string;
  batchNumber: string;
}
