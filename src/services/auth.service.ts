import type { LoginRequest, LoginResponse } from 'src/types/auth.types';

import { apiService } from './api.service';

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return apiService.post<LoginResponse>('/auth/admin/login', credentials);
  },

  async logout(): Promise<void> {
    return apiService.post<void>('/auth/logout');
  },

  async refreshToken(): Promise<{ token: string }> {
    return apiService.post<{ token: string }>('/auth/refresh');
  },

  async getProfile(): Promise<LoginResponse['user']> {
    return apiService.get<LoginResponse['user']>('/auth/profile');
  },
};
