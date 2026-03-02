import { api } from './api';
import type { Reward, RewardListItem } from '../types/reward.types';

interface PaginatedResponse {
  data: RewardListItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface GetRewardsParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  isActive?: boolean;
  type?: string;
}

export interface CreateRewardPayload {
  name: string;
  description?: string;
  type: 'free_item' | 'discount' | 'voucher';
  pointsCost: number;
  stockLimit?: number;
  isActive?: boolean;
  validFrom: string;
  validUntil: string;
}

export const rewardsService = {
  async getRewards(params: GetRewardsParams): Promise<PaginatedResponse> {
    const { data } = await api.get('/rewards', { params });
    return data;
  },

  async getReward(id: string): Promise<{ data: Reward }> {
    const { data } = await api.get(`/rewards/${id}`);
    return data;
  },

  async createReward(payload: CreateRewardPayload): Promise<{ data: Reward }> {
    const { data } = await api.post('/rewards', payload);
    return data;
  },

  async updateReward(id: string, payload: Partial<CreateRewardPayload>): Promise<{ data: Reward }> {
    const { data } = await api.patch(`/rewards/${id}`, payload);
    return data;
  },

  async deleteReward(id: string): Promise<{ data: Reward }> {
    const { data } = await api.delete(`/rewards/${id}`);
    return data;
  },
};
