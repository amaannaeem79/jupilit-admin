import type { ApiResponse } from 'src/types/common.types';
import type { LoginRequest, LoginResponse } from 'src/types/auth.types';

import { apiService } from './api.service';

export const authService = {
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    return apiService.post<ApiResponse<LoginResponse>>('/auth/login', credentials);
  },

  async logout(): Promise<ApiResponse<void>> {
    return apiService.post<ApiResponse<void>>('/auth/logout');
  },

  async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    return apiService.post<ApiResponse<{ token: string }>>('/auth/refresh');
  },

  async getProfile(): Promise<ApiResponse<LoginResponse['user']>> {
    return apiService.get<ApiResponse<LoginResponse['user']>>('/auth/profile');
  },
};
