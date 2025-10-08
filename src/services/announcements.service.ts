import type {
  Announcement,
  CreateAnnouncementDto,
  UpdateAnnouncementDto,
  AnnouncementQueryParams,
  AnnouncementListResponse,
  AnnouncementStatistics,
} from 'src/types/announcement.types';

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
}

export const announcementService = new AnnouncementService();
