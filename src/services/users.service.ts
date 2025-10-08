import { apiService } from './api.service';

import type {
  User,
  UserStatistics,
  GetUsersQueryDto,
  UsersListResponse,
  CreateAdminUserDto,
  UpdateUserDto,
} from '../types/user.types';

class UsersService {
  private basePath = '/users';

  // Create admin user
  async createAdminUser(data: CreateAdminUserDto): Promise<User> {
    return apiService.post<User>(`${this.basePath}/admin`, data);
  }

  // Get all users with filters and pagination
  async getUsers(query: GetUsersQueryDto = {}): Promise<UsersListResponse> {
    const params = new URLSearchParams();

    if (query.search) params.append('search', query.search);
    if (query.role) params.append('role', query.role);
    if (query.status) params.append('status', query.status);
    if (query.source) params.append('source', query.source);
    if (query.age_group) params.append('age_group', query.age_group);
    if (query.page) params.append('page', query.page.toString());
    if (query.limit) params.append('limit', query.limit.toString());
    if (query.sort_by) params.append('sort_by', query.sort_by);
    if (query.sort_order) params.append('sort_order', query.sort_order);

    return apiService.get<UsersListResponse>(`${this.basePath}?${params.toString()}`);
  }

  // Get user statistics
  async getUserStatistics(): Promise<UserStatistics> {
    return apiService.get<UserStatistics>(`${this.basePath}/statistics`);
  }

  // Get current user profile
  async getProfile(): Promise<User> {
    return apiService.get<User>(`${this.basePath}/profile`);
  }

  // Update current user profile
  async updateProfile(data: UpdateUserDto): Promise<User> {
    return apiService.patch<User>(`${this.basePath}/profile`, data);
  }

  // Get user by ID
  async getUserById(id: string): Promise<User> {
    return apiService.get<User>(`${this.basePath}/${id}`);
  }

  // Update user (admin)
  async updateUser(id: string, data: UpdateUserDto): Promise<User> {
    return apiService.patch<User>(`${this.basePath}/${id}`, data);
  }

  // Delete user (soft delete)
  async deleteUser(id: string): Promise<null> {
    return apiService.delete<null>(`${this.basePath}/${id}`);
  }

  // Restore deleted user
  async restoreUser(id: string): Promise<User> {
    return apiService.post<User>(`${this.basePath}/${id}/restore`);
  }
}

export const usersService = new UsersService();
