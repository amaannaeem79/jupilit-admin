import { apiService } from './api.service';

import type { AdminNotification } from './socket.service';

export interface GetNotificationsParams {
  limit?: number;
  offset?: number;
  unreadOnly?: boolean;
}

export interface NotificationsResponse {
  notifications: AdminNotification[];
  total: number;
  unread: number;
}

export interface UnreadCountResponse {
  unreadCount: number;
}

class AdminNotificationsService {
  private readonly basePath = '/admin-notifications';

  /**
   * Get paginated list of notifications
   */
  async getNotifications(params: GetNotificationsParams = {}): Promise<NotificationsResponse> {
    const { limit = 20, offset = 0, unreadOnly = false } = params;

    const response = await apiService.get<any>(this.basePath, {
      params: { limit, offset, unreadOnly },
    });

    // API interceptor already unwraps one level, response is { success, data, meta }
    return {
      notifications: response.data || [],
      total: response.meta?.total || 0,
      unread: response.meta?.unread || 0,
    };
  }

  /**
   * Get unread notification count
   */
  async getUnreadCount(): Promise<number> {
    const response = await apiService.get<any>(`${this.basePath}/unread-count`);

    // API interceptor already unwraps, response is { unreadCount }
    return response.unreadCount || 0;
  }

  /**
   * Mark a single notification as read
   */
  async markAsRead(notificationId: string): Promise<AdminNotification> {
    const response = await apiService.post<any>(`${this.basePath}/${notificationId}/mark-as-read`);

    // API interceptor already unwraps, response is the notification object
    return response;
  }

  /**
   * Mark all notifications as read
   */
  async markAllAsRead(): Promise<number> {
    const response = await apiService.post<any>(`${this.basePath}/mark-all-as-read`);

    // API interceptor already unwraps, response is { markedCount }
    return response.markedCount || 0;
  }

  /**
   * Delete a notification
   */
  async deleteNotification(notificationId: string): Promise<void> {
    await apiService.delete<any>(`${this.basePath}/${notificationId}`);
  }
}

export const adminNotificationsService = new AdminNotificationsService();
