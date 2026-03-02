import { api } from './api';

interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface LoginResponse {
  data: {
    accessToken: string;
    refreshToken: string;
    admin: AdminUser;
  };
}

interface RefreshResponse {
  data: {
    accessToken: string;
    refreshToken: string;
  };
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse['data']> {
    const response = await api.post<LoginResponse>('/auth/admin/login', {
      email,
      password,
    });
    return response.data.data;
  },

  async refreshToken(refreshToken: string): Promise<RefreshResponse['data']> {
    const response = await api.post<RefreshResponse>('/auth/admin/refresh', {
      refreshToken,
    });
    return response.data.data;
  },
};
