/**
 * Shared Types from Backend
 *
 * This file contains type definitions synced from jupilit-backend.
 * DO NOT EDIT MANUALLY - Use sync-types.sh script to update from backend.
 *
 * Source: jupilit-backend/src/database/models/user.model.ts
 * Last synced: 2024-01-07
 */

// ============================================
// ENUMS - Synced from Backend
// ============================================

export enum UserRole {
  ADMIN = 'admin',
  EDITOR = 'editor',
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
  AGE_7_8 = '7-8',
  AGE_9_12 = '9-12',
  AGE_13_15 = '13-15',
}

export enum UserSource {
  ADMIN = 'admin',
  APP = 'app',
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
  newUsersThisMonth: number;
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
