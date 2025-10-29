export enum AchievementType {
  STREAK = 'streak',
  STORIES = 'stories',
  HOURS = 'hours',
}

export interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  description: string;
  threshold: number;
  locked_badge_url: string;
  unlocked_badge_url: string;
  display_order: number;
  points_reward: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateAchievementRequest {
  type: AchievementType;
  title: string;
  description?: string;
  threshold: number;
  locked_badge_url?: string;
  unlocked_badge_url?: string;
  display_order?: number;
  points_reward?: number;
  is_active?: boolean;
}

export interface UpdateAchievementRequest {
  type?: AchievementType;
  title?: string;
  description?: string;
  threshold?: number;
  locked_badge_url?: string;
  unlocked_badge_url?: string;
  display_order?: number;
  points_reward?: number;
  is_active?: boolean;
}

export interface AchievementResponse {
  success: boolean;
  message: string;
  data: Achievement;
}

export interface AchievementsListResponse {
  success: boolean;
  message: string;
  data: Achievement[];
}
