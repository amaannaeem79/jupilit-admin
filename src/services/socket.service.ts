import { io, Socket } from 'socket.io-client';

import { appConfig } from 'src/config/app.config';

// TypeScript types for notifications
export interface AdminNotification {
  id: string;
  user_id: string;
  type: AdminNotificationType;
  title: string;
  message: string;
  icon?: string;
  color?: string;
  link?: string;
  is_read: boolean;
  read_at?: string;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export enum AdminNotificationType {
  ANNOUNCEMENT_CREATED = 'announcement_created',
  ANNOUNCEMENT_UPDATED = 'announcement_updated',
  ANNOUNCEMENT_DELETED = 'announcement_deleted',
  USER_REGISTERED = 'user_registered',
  STORY_PUBLISHED = 'story_published',
  SYSTEM_ALERT = 'system_alert',
}

class SocketService {
  private socket: Socket | null = null;

  /**
   * Connect to the WebSocket server
   */
  connect(token: string): void {
    if (this.socket?.connected) {
      console.log('[Socket] Already connected');
      return;
    }

    // Create socket connection to root namespace
    // Remove /api suffix from baseUrl for WebSocket connection
    const socketUrl = appConfig.api.baseUrl.replace(/\/api\/?$/, '');
    console.log('[Socket] Connecting to:', socketUrl);

    this.socket = io(socketUrl, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    // Connection event handlers
    this.socket.on('connect', () => {
      console.log('[Socket] Connected successfully:', this.socket?.id);
    });

    this.socket.on('connect_error', (error) => {
      console.error('[Socket] Connection error:', error.message);
    });

    this.socket.on('disconnect', (reason) => {
      console.log('[Socket] Disconnected:', reason);
    });

    this.socket.on('error', (error) => {
      console.error('[Socket] Error:', error);
    });
  }

  /**
   * Disconnect from the WebSocket server
   */
  disconnect(): void {
    if (this.socket) {
      console.log('[Socket] Disconnecting...');
      this.socket.disconnect();
      this.socket = null;
    }
  }

  /**
   * Check if socket is connected
   */
  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  /**
   * Listen for admin notifications
   */
  onAdminNotification(callback: (notification: AdminNotification) => void): void {
    if (!this.socket) {
      console.error('[Socket] Cannot listen for notifications - not connected');
      return;
    }

    this.socket.on('admin_notification', (data: AdminNotification) => {
      console.log('[Socket] Received admin notification:', data);
      callback(data);
    });
  }

  /**
   * Remove admin notification listener
   */
  offAdminNotification(): void {
    if (this.socket) {
      this.socket.off('admin_notification');
    }
  }

  /**
   * Emit a custom event to the server
   */
  emit(event: string, data: any): void {
    if (!this.socket) {
      console.error('[Socket] Cannot emit event - not connected');
      return;
    }

    this.socket.emit(event, data);
  }

  /**
   * Listen for a custom event from the server
   */
  on(event: string, callback: (data: any) => void): void {
    if (!this.socket) {
      console.error('[Socket] Cannot listen for event - not connected');
      return;
    }

    this.socket.on(event, callback);
  }

  /**
   * Remove a custom event listener
   */
  off(event: string): void {
    if (this.socket) {
      this.socket.off(event);
    }
  }

  /**
   * Get the socket instance (use with caution)
   */
  getSocket(): Socket | null {
    return this.socket;
  }
}

// Export singleton instance
export const socketService = new SocketService();
