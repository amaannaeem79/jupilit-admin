/**
 * Shared Types from Backend
 *
 * This file contains type definitions synced from jupilit-backend.
 * DO NOT EDIT MANUALLY - Use sync-types.sh script to update from backend.
 *
 * Source: jupilit-backend/src/database/models/user.model.ts
 * Last synced: 2025-10-08 15:41:41
 */

// ============================================
// ENUMS - Synced from Backend
// ============================================

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

export enum SubscriptionType {
  FREE = 'free',
  PREMIUM = 'premium',
}

export enum AgeGroup {
  AGE_7_9 = '7-9',
  AGE_10_12 = '10-12',
  AGE_13_15 = '13-15',
}

export enum UserSource {
  ADMIN = 'admin',
  APP = 'app',
}

// ============================================
// STORY ENUMS - Synced from Backend
// ============================================

export enum StoryCategory {
  ADVENTURE = 'adventure',
  FANTASY = 'fantasy',
  SCIENCE = 'science',
  HISTORY = 'history',
  FAIRY_TALE = 'fairy_tale',
  MYSTERY = 'mystery',
  COMEDY = 'comedy',
  EDUCATIONAL = 'educational',
}

export enum StoryStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DRAFT = 'draft',
}

export enum StoryAccessLevel {
  FREE = 'free',
  PREMIUM = 'premium',
}

export enum ImagePosition {
  TOP = 'top',
  BOTTOM = 'bottom',
  MIDDLE = 'middle',
  FULL = 'full',
}

export enum CorrectAnswer {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
}

// ============================================
// USER INTERFACES - Synced from Backend
// ============================================

export interface User {
  id: string;
  email: string;
  name: string;
  age: number | null;
  age_group: AgeGroup | null;
  avatar: string | null;
  role: UserRole;
  status: UserStatus;
  source: UserSource;
  subscription_type: SubscriptionType;
  subscription_expires_at: Date | null;
  email_verified: boolean;
  email_verified_at: Date | null;
  points: number;
  current_streak: number;
  stories_read: number;
  time_spent_reading: number;
  games_played: number;
  total_logins: number;
  last_reading_at: Date | null;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date | null;
}

// ============================================
// DTOs - Synced from Backend
// ============================================

export interface CreateAdminUserDto {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
}

export interface CreateUserDto {
  email: string;
  password: string;
  name: string;
  age?: number;
  avatar?: string;
  role?: UserRole;
}

export interface UpdateUserDto {
  name?: string;
  age?: number;
  avatar?: string;
  role?: UserRole;
  status?: UserStatus;
  subscription_type?: SubscriptionType;
  subscription_expires_at?: Date;
  email_verified?: boolean;
  email_verified_at?: Date;
}

export interface UpdateUserProfileDto {
  name?: string;
  age?: number;
  avatar?: string;
}

export interface UserFilterDto {
  page?: number;
  limit?: number;
  search?: string;
  role?: UserRole;
  status?: UserStatus;
  source?: UserSource;
  subscription_type?: SubscriptionType;
  age_group?: AgeGroup;
}

export interface UserStatistics {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  suspendedUsers: number;
  premiumUsers: number;
  freeUsers: number;
  appUsers: number;
  adminUsers: number;
  byAgeGroup: {
    '7-9': number;
    '10-12': number;
    '13-15': number;
  };
  newUsersThisMonth: number;
}

// ============================================
// STORY INTERFACES - Synced from Backend
// ============================================

export interface StoryImage {
  id?: string;
  story_id?: string;
  image_url: string;
  page_number: number;
  position: ImagePosition;
  display_order?: number;
  alt_text?: string;
  caption?: string;
  width_percentage?: number;
  created_at?: Date;
  updated_at?: Date;
}

export interface StoryQuiz {
  id?: string;
  story_id?: string;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: CorrectAnswer;
  display_order?: number;
  points_reward?: number;
  explanation?: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface Story {
  id: string;
  title: string;
  content: string;
  summary: string | null;
  cover_image: string | null;
  author: string | null;
  age_group: AgeGroup;
  access_level: StoryAccessLevel;
  status: StoryStatus;
  word_count: number;
  character_count: number;
  estimated_reading_time_minutes: number;
  suggested_pages: number;
  points_reward: number;
  views: number;
  likes: number;
  completed_count: number;
  tags: string[] | null;
  illustrations: string[] | null;
  images?: StoryImage[];
  quizzes?: StoryQuiz[];
  batch_number: number | null;
  display_order: number | null;
  created_at: Date;
  updated_at: Date;
}

export interface StoryListItem {
  id: string;
  title: string;
  summary: string | null;
  cover_image: string | null;
  author: string | null;
  age_group: AgeGroup;
  access_level: StoryAccessLevel;
  status: StoryStatus;
  word_count: number;
  estimated_reading_time_minutes: number;
  suggested_pages: number;
  points_reward: number;
  views: number;
  likes: number;
  images?: StoryImage[];
  quizzes?: StoryQuiz[];
  batch_number: number | null;
  display_order: number | null;
  created_at: Date;
}

export interface StoryStatistics {
  total: number;
  active: number;
  inactive: number;
  draft: number;
  free: number;
  premium: number;
  byAgeGroup: {
    '7-8': number;
    '9-12': number;
    '13-15': number;
  };
}

// ============================================
// API RESPONSE WRAPPERS
// ============================================

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

// ============================================
// HELPER TYPES
// ============================================

export type UserListItem = Pick<
  User,
  | 'id'
  | 'email'
  | 'name'
  | 'avatar'
  | 'role'
  | 'status'
  | 'source'
  | 'subscription_type'
  | 'email_verified'
  | 'created_at'
>;

export type UserProfile = Omit<User, 'password'>;
