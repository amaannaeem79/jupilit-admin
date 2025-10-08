/**
 * User Types for Frontend
 *
 * This file re-exports types from the shared backend types
 * and adds frontend-specific type extensions if needed.
 */

export {
  UserRole,
  AgeGroup,
  UserStatus,
  UserSource,
  SubscriptionType,
} from '../shared/backend-types';

// Re-export all types from shared backend types
export type {
  User,
  ApiResponse,
  UserProfile,
  UserListItem,
  CreateUserDto,
  UpdateUserDto,
  UserFilterDto,
  UserStatistics,
  PaginatedResponse,
  CreateAdminUserDto,
  UpdateUserProfileDto,
} from '../shared/backend-types';

// ============================================
// FRONTEND-SPECIFIC TYPES & ALIASES
// ============================================

// Backward compatibility alias
import type { User, UserRole, UserStatus, UserSource } from '../shared/backend-types';

export type UserProps = User;

// Frontend-specific query types
export interface GetUsersQueryDto {
  search?: string;
  role?: UserRole;
  status?: UserStatus;
  source?: UserSource;
  age_group?: string;
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_order?: 'ASC' | 'DESC';
}

// Additional frontend response types
export interface UsersListResponse {
  data: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
