import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { socketService, type AdminNotification } from 'src/services/socket.service';
import { adminNotificationsService } from 'src/services/admin-notifications.service';

export const useNotifications = () => {
  const queryClient = useQueryClient();
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch notifications from API
  const notificationsQuery = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const response = await adminNotificationsService.getNotifications({
        limit: 50,
        offset: 0,
      });
      setNotifications(response.notifications);
      setUnreadCount(response.unread);
      return response;
    },
    refetchOnWindowFocus: true,
  });

  // Fetch unread count
  const unreadCountQuery = useQuery({
    queryKey: ['notifications-unread-count'],
    queryFn: async () => {
      const count = await adminNotificationsService.getUnreadCount();
      setUnreadCount(count);
      return count;
    },
    refetchInterval: 30000, // Refetch every 30 seconds as fallback
  });

  // Mark as read mutation
  const markAsReadMutation = useMutation({
    mutationFn: (notificationId: string) => adminNotificationsService.markAsRead(notificationId),
    onSuccess: (updatedNotification) => {
      // Update local state
      setNotifications((prev) =>
        prev.map((n) => (n.id === updatedNotification.id ? updatedNotification : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      // Invalidate queries to refetch
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['notifications-unread-count'] });
    },
  });

  // Mark all as read mutation
  const markAllAsReadMutation = useMutation({
    mutationFn: () => adminNotificationsService.markAllAsRead(),
    onSuccess: () => {
      // Update local state
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
      // Invalidate queries to refetch
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['notifications-unread-count'] });
    },
  });

  // Delete notification mutation
  const deleteNotificationMutation = useMutation({
    mutationFn: (notificationId: string) =>
      adminNotificationsService.deleteNotification(notificationId),
    onSuccess: (_, notificationId) => {
      // Update local state
      setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
      // Invalidate queries to refetch
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['notifications-unread-count'] });
    },
  });

  // Listen for real-time notifications via WebSocket
  useEffect(() => {
    const handleNewNotification = (notification: AdminNotification) => {
      console.log('[useNotifications] Received new notification:', notification);

      // Add to local state if not already there
      setNotifications((prev) => {
        const exists = prev.some((n) => n.id === notification.id);
        if (exists) return prev;
        return [notification, ...prev];
      });

      // Increment unread count if notification is unread
      if (!notification.is_read) {
        setUnreadCount((prev) => prev + 1);
      }

      // Invalidate queries to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['notifications-unread-count'] });

      // Optional: Show browser notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(notification.title, {
          body: notification.message,
          icon: '/assets/logo512.png',
        });
      }
    };

    // Subscribe to WebSocket notifications
    socketService.onAdminNotification(handleNewNotification);

    // Cleanup on unmount
    return () => {
      socketService.offAdminNotification();
    };
  }, [queryClient]);

  // Request browser notification permission
  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  // Public API
  return {
    notifications,
    unreadCount,
    isLoading: notificationsQuery.isLoading || unreadCountQuery.isLoading,
    markAsRead: markAsReadMutation.mutate,
    markAllAsRead: markAllAsReadMutation.mutate,
    deleteNotification: deleteNotificationMutation.mutate,
    refetch: notificationsQuery.refetch,
    requestNotificationPermission,
  };
};
