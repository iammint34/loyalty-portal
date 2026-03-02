import { create } from 'zustand';

interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  admin: AdminUser | null;
  isAuthenticated: boolean;
  setAuth: (data: { accessToken: string; refreshToken: string; admin: AdminUser }) => void;
  setTokens: (data: { accessToken: string; refreshToken: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  admin: null,
  isAuthenticated: false,
  setAuth: ({ accessToken, refreshToken, admin }) =>
    set({ accessToken, refreshToken, admin, isAuthenticated: true }),
  setTokens: ({ accessToken, refreshToken }) =>
    set({ accessToken, refreshToken }),
  logout: () =>
    set({ accessToken: null, refreshToken: null, admin: null, isAuthenticated: false }),
}));
