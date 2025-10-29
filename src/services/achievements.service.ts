import { apiService } from './api.service';
import {
  Achievement,
  CreateAchievementRequest,
  UpdateAchievementRequest,
  AchievementResponse,
  AchievementsListResponse,
} from '../types/achievement.types';

export const achievementsService = {
  // Get all achievements
  async getAllAchievements(): Promise<Achievement[]> {
    try {
      const response: any = await apiService.get('/achievements');
      return response.data || [];
    } catch (error) {
      console.error('Error fetching achievements:', error);
      throw error;
    }
  },

  // Get achievement by ID
  async getAchievementById(id: string): Promise<Achievement> {
    try {
      const response: any = await apiService.get(`/achievements/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching achievement ${id}:`, error);
      throw error;
    }
  },

  // Create new achievement
  async createAchievement(data: CreateAchievementRequest): Promise<Achievement> {
    try {
      const response: any = await apiService.post('/achievements', data);
      return response.data;
    } catch (error) {
      console.error('Error creating achievement:', error);
      throw error;
    }
  },

  // Update achievement
  async updateAchievement(id: string, data: UpdateAchievementRequest): Promise<Achievement> {
    try {
      const response: any = await apiService.put(`/achievements/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Error updating achievement ${id}:`, error);
      throw error;
    }
  },

  // Delete achievement
  async deleteAchievement(id: string): Promise<void> {
    try {
      await apiService.delete(`/achievements/${id}`);
    } catch (error) {
      console.error(`Error deleting achievement ${id}:`, error);
      throw error;
    }
  },

  // Upload locked badge image to S3
  async uploadLockedBadge(
    achievementId: string,
    file: File
  ): Promise<{ signedUrl: string; s3Key: string }> {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response: any = await apiService.post(
        `/achievements/${achievementId}/upload/locked-badge`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      return {
        signedUrl: response.data.signedUrl,
        s3Key: response.data.s3Key,
      };
    } catch (error) {
      console.error('Error uploading locked badge:', error);
      throw error;
    }
  },

  // Upload unlocked badge image to S3
  async uploadUnlockedBadge(
    achievementId: string,
    file: File
  ): Promise<{ signedUrl: string; s3Key: string }> {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response: any = await apiService.post(
        `/achievements/${achievementId}/upload/unlocked-badge`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      return {
        signedUrl: response.data.signedUrl,
        s3Key: response.data.s3Key,
      };
    } catch (error) {
      console.error('Error uploading unlocked badge:', error);
      throw error;
    }
  },

  // Upload shield badge image
  async uploadShieldBadge(
    achievementId: string,
    file: File
  ): Promise<{ signedUrl: string; s3Key: string }> {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response: any = await apiService.post(
        `/achievements/${achievementId}/upload/shield-badge`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      return {
        signedUrl: response.data.signedUrl,
        s3Key: response.data.s3Key,
      };
    } catch (error) {
      console.error('Error uploading shield badge:', error);
      throw error;
    }
  },

  // Legacy method - kept for backward compatibility
  async uploadBadgeImage(file: File): Promise<string> {
    console.warn(
      'uploadBadgeImage is deprecated. Use uploadLockedBadge, uploadUnlockedBadge, or uploadShieldBadge instead'
    );
    return `https://placeholder.com/${file.name}`;
  },
};
