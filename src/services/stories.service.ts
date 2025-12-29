import type {
  Story,
  StoryListItem,
  StoryStatistics,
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
  age_group?: AgeGroup | '';
  access_level?: StoryAccessLevel | '';
  status?: StoryStatus | '';
  batch_number?: string;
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
  age_group: AgeGroup;
  access_level: StoryAccessLevel;
  status?: StoryStatus;
  points_reward?: number;
  tags?: string[];
  illustrations?: string[];
  images?: StoryImage[];
  batch_number: number;
  display_order?: number;
}

export interface UpdateStoryData {
  title?: string;
  content?: string;
  summary?: string;
  cover_image?: string;
  author?: string;
  age_group?: AgeGroup;
  access_level?: StoryAccessLevel;
  status?: StoryStatus;
  points_reward?: number;
  tags?: string[];
  illustrations?: string[];
  images?: StoryImage[];
  batch_number?: number | null;
  display_order?: number | null;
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

  /**
   * Get batch information for batch dropdown
   */
  async getBatchInfo(): Promise<{
    maxBatch: number;
    batches: Array<{ batch_number: number; count: number }>;
  }> {
    return apiService.get<{
      maxBatch: number;
      batches: Array<{ batch_number: number; count: number }>;
    }>(`${this.basePath}/batch-info`);
  }

  /**
   * Validate if a batch can accept more stories
   */
  async validateBatch(
    batchNumber: number,
    excludeStoryId?: string
  ): Promise<{ valid: boolean; message?: string; currentCount: number }> {
    const params = excludeStoryId ? { excludeStoryId } : {};
    return apiService.get<{ valid: boolean; message?: string; currentCount: number }>(
      `${this.basePath}/validate-batch/${batchNumber}`,
      { params }
    );
  }

  /**
   * Upload cover image to S3
   */
  async uploadCoverImage(
    storyId: string,
    file: File
  ): Promise<{ signedUrl: string; s3Key: string }> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiService.post<{ signedUrl: string; s3Key: string }>(
      `${this.basePath}/${storyId}/upload/cover-image`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );

    return response;
  }

  /**
   * Upload story image to S3
   */
  async uploadStoryImage(
    storyId: string,
    file: File
  ): Promise<{ signedUrl: string; s3Key: string }> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiService.post<{ signedUrl: string; s3Key: string }>(
      `${this.basePath}/${storyId}/upload/story-image`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );

    return response;
  }

  /**
   * Update story display order within batch
   */
  async reorderStory(
    storyId: string,
    newOrder: number
  ): Promise<{ success: boolean; story: any }> {
    return apiService.put<{ success: boolean; story: any }>(
      `${this.basePath}/reorder`,
      { storyId, newOrder }
    );
  }
}

export const storiesService = new StoriesService();
