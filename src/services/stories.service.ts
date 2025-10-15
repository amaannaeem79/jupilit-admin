import type {
  Story,
  StoryListItem,
  StoryStatistics,
  StoryCategory,
  AgeGroup,
  StoryAccessLevel,
  StoryStatus,
  StoryImage,
} from 'src/shared/backend-types';

import { apiService } from './api.service';

interface GetStoriesParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: StoryCategory | '';
  age_group?: AgeGroup | '';
  access_level?: StoryAccessLevel | '';
  status?: StoryStatus | '';
  sort_by?: string;
  sort_order?: 'ASC' | 'DESC';
}

interface StoriesListResponse {
  data: StoryListItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateStoryData {
  title: string;
  content: string;
  summary?: string;
  cover_image?: string;
  author?: string;
  category: StoryCategory;
  age_group: AgeGroup;
  access_level: StoryAccessLevel;
  status?: StoryStatus;
  points_reward?: number;
  tags?: string[];
  illustrations?: string[];
  images?: StoryImage[];
}

export interface UpdateStoryData {
  title?: string;
  content?: string;
  summary?: string;
  cover_image?: string;
  author?: string;
  category?: StoryCategory;
  age_group?: AgeGroup;
  access_level?: StoryAccessLevel;
  status?: StoryStatus;
  points_reward?: number;
  tags?: string[];
  illustrations?: string[];
  images?: StoryImage[];
}

class StoriesService {
  private readonly basePath = '/stories';

  async getAll(params?: GetStoriesParams): Promise<StoriesListResponse> {
    return apiService.get<StoriesListResponse>(this.basePath, { params });
  }

  async getById(id: string): Promise<Story> {
    return apiService.get<Story>(`${this.basePath}/${id}`);
  }

  async create(data: CreateStoryData): Promise<Story> {
    return apiService.post<Story>(this.basePath, data);
  }

  async update(id: string, data: UpdateStoryData): Promise<Story> {
    return apiService.put<Story>(`${this.basePath}/${id}`, data);
  }

  async delete(id: string): Promise<{ success: boolean; message: string }> {
    return apiService.delete<{ success: boolean; message: string }>(`${this.basePath}/${id}`);
  }

  async restore(id: string): Promise<Story> {
    return apiService.post<Story>(`${this.basePath}/${id}/restore`);
  }

  async bulkDelete(ids: string[]): Promise<{ success: boolean; message: string; count: number }> {
    return apiService.post<{ success: boolean; message: string; count: number }>(
      `${this.basePath}/bulk-delete`,
      { ids }
    );
  }

  async getStatistics(): Promise<StoryStatistics> {
    return apiService.get<StoryStatistics>(`${this.basePath}/statistics`);
  }
}

export const storiesService = new StoriesService();
