// ============================================
// ANNOUNCEMENT TYPES - Synced from Backend
// ============================================

export enum AnnouncementType {
  INFO = 'info',
  WARNING = 'warning',
  SUCCESS = 'success',
  ERROR = 'error',
  PROMOTION = 'promotion',
}

export enum TargetAudience {
  ALL = 'all',
  PREMIUM = 'premium',
  FREE = 'free',
  ADMIN = 'admin',
}

export enum AnnouncementStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SCHEDULED = 'scheduled',
  EXPIRED = 'expired',
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  type: AnnouncementType;
  target_audience: TargetAudience;
  status: AnnouncementStatus;
  scheduled_at?: string | null;
  expires_at?: string | null;
  image_url?: string | null;
  action_url?: string | null;
  action_text?: string | null;
  priority: number;
  is_sticky: boolean;
  metadata?: Record<string, any> | null;
  created_at: string;
  updated_at: string;
}

export interface CreateAnnouncementDto {
  title: string;
  message: string;
  type?: AnnouncementType;
  target_audience?: TargetAudience;
  status?: AnnouncementStatus;
  scheduled_at?: string;
  expires_at?: string;
  image_url?: string;
  action_url?: string;
  action_text?: string;
  priority?: number;
  is_sticky?: boolean;
  metadata?: Record<string, any>;
}

export interface UpdateAnnouncementDto {
  title?: string;
  message?: string;
  type?: AnnouncementType;
  target_audience?: TargetAudience;
  status?: AnnouncementStatus;
  scheduled_at?: string;
  expires_at?: string;
  image_url?: string;
  action_url?: string;
  action_text?: string;
  priority?: number;
  is_sticky?: boolean;
  metadata?: Record<string, any>;
}

export interface AnnouncementQueryParams {
  status?: AnnouncementStatus;
  type?: AnnouncementType;
  target_audience?: TargetAudience;
  search?: string;
  page?: number;
  limit?: number;
}

export interface AnnouncementListResponse {
  data: Announcement[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AnnouncementStatistics {
  total: number;
  active: number;
  inactive: number;
  scheduled: number;
  expired: number;
}
