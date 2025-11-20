import type {
  Announcement,
  CreateAnnouncementDto,
  UpdateAnnouncementDto,
  AnnouncementQueryParams,
  AnnouncementListResponse,
  AnnouncementStatistics,
} from 'src/types/announcement.types';

import { appConfig } from 'src/config/app.config';

import { apiService } from './api.service';

class AnnouncementService {
  private readonly baseUrl = '/announcements';

  async getAll(params?: AnnouncementQueryParams): Promise<AnnouncementListResponse> {
    return apiService.get<AnnouncementListResponse>(this.baseUrl, { params });
  }

  async getById(id: string): Promise<Announcement> {
    return apiService.get<Announcement>(`${this.baseUrl}/${id}`);
  }

  async getActive(): Promise<Announcement[]> {
    return apiService.get<Announcement[]>(`${this.baseUrl}/active`);
  }

  async getStatistics(): Promise<AnnouncementStatistics> {
    return apiService.get<AnnouncementStatistics>(`${this.baseUrl}/statistics`);
  }

  async create(data: CreateAnnouncementDto): Promise<Announcement> {
    return apiService.post<Announcement>(this.baseUrl, data);
  }

  async update(id: string, data: UpdateAnnouncementDto): Promise<Announcement> {
    return apiService.patch<Announcement>(`${this.baseUrl}/${id}`, data);
  }

  async delete(id: string): Promise<void> {
    return apiService.delete<void>(`${this.baseUrl}/${id}`);
  }

  async bulkDelete(ids: string[]): Promise<{ deleted: number }> {
    return apiService.post<{ deleted: number }>(`${this.baseUrl}/bulk-delete`, { ids });
  }

  async uploadImage(announcementId: string, file: File): Promise<{ image_url: string }> {
    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('token');

    const response = await fetch(
      `${appConfig.api.baseUrl}${this.baseUrl}/${announcementId}/upload-image`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error('Failed to upload image');
    }

    const result = await response.json();
    return result.data;
  }
}

export const announcementService = new AnnouncementService();
