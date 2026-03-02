import { api } from './api';
import type { RedemptionListItem } from '../types/redemption.types';

interface PaginatedResponse {
  data: RedemptionListItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface GetRedemptionsParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

export const redemptionsService = {
  async getRedemptions(params: GetRedemptionsParams): Promise<PaginatedResponse> {
    const { data } = await api.get('/redemptions', { params });
    return data;
  },

  async getRedemption(id: string): Promise<{ data: RedemptionListItem }> {
    const { data } = await api.get(`/redemptions/${id}`);
    return data;
  },

  async verifyRedemption(id: string): Promise<{ data: RedemptionListItem }> {
    const { data } = await api.post(`/redemptions/${id}/verify`);
    return data;
  },
};
