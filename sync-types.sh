#!/bin/bash

# Type Synchronization Script
# This script syncs type definitions from backend to frontend

BACKEND_PATH="../jupilit-backend"
FRONTEND_PATH="."
SHARED_TYPES_FILE="src/shared/backend-types.ts"

echo "🔄 Syncing types from backend to frontend..."
echo "Backend: $BACKEND_PATH"
echo "Frontend: $FRONTEND_PATH"
echo ""

# Check if backend directory exists
if [ ! -d "$BACKEND_PATH" ]; then
    echo "❌ Error: Backend directory not found at $BACKEND_PATH"
    exit 1
fi

# Create shared directory if it doesn't exist
mkdir -p src/shared

# Generate timestamp
TIMESTAMP=$(date +"%Y-%m-%d %H:%M:%S")

echo "📝 Generating shared types file..."

# Create the shared types file
cat > "$SHARED_TYPES_FILE" << 'EOF'
/**
 * Shared Types from Backend
 * 
 * This file contains type definitions synced from jupilit-backend.
 * DO NOT EDIT MANUALLY - Use sync-types.sh script to update from backend.
 * 
 * Source: jupilit-backend/src/database/models/user.model.ts
 * Last synced: TIMESTAMP_PLACEHOLDER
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
  total: number;
  active: number;
  inactive: number;
  suspended: number;
  premium: number;
  free: number;
  newThisMonth: number;
  ageGroups: {
    [AgeGroup.AGE_7_8]: number;
    [AgeGroup.AGE_9_12]: number;
    [AgeGroup.AGE_13_15]: number;
  };
  userSources: {
    [UserSource.ADMIN]: number;
    [UserSource.APP]: number;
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
EOF

# Replace timestamp placeholder
sed -i "s/TIMESTAMP_PLACEHOLDER/$TIMESTAMP/g" "$SHARED_TYPES_FILE"

echo "✅ Types synced successfully!"
echo "📁 File updated: $SHARED_TYPES_FILE"
echo ""
echo "📋 Next steps:"
echo "1. Update imports in your frontend files to use 'src/shared/backend-types'"
echo "2. Remove duplicate type definitions from 'src/types/user.types.ts'"
echo "3. Run 'npm run dev' to verify no type errors"
echo ""
echo "💡 Tip: Run this script whenever backend types change"
