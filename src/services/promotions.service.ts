import { api } from './api';
import type { Promotion, PromotionListItem } from '../types/promotion.types';

interface PaginatedResponse {
  data: PromotionListItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface GetPromotionsParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  isActive?: boolean;
  type?: string;
}

export interface CreatePromotionPayload {
  name: string;
  description?: string;
  type: 'standard' | 'multiplier' | 'bonus';
  startDate: string;
  endDate: string;
  isActive?: boolean;
  rules: {
    minSpend?: number;
    pointsAwarded?: number;
    multiplier?: number;
    dayOfWeek?: string;
  }[];
}

export const promotionsService = {
  async getPromotions(params: GetPromotionsParams): Promise<PaginatedResponse> {
    const { data } = await api.get('/promotions', { params });
    return data;
  },

  async getPromotion(id: string): Promise<{ data: Promotion }> {
    const { data } = await api.get(`/promotions/${id}`);
    return data;
  },

  async createPromotion(payload: CreatePromotionPayload): Promise<{ data: Promotion }> {
    const { data } = await api.post('/promotions', payload);
    return data;
  },

  async updatePromotion(id: string, payload: Partial<CreatePromotionPayload>): Promise<{ data: Promotion }> {
    const { data } = await api.patch(`/promotions/${id}`, payload);
    return data;
  },

  async deletePromotion(id: string): Promise<{ data: Promotion }> {
    const { data } = await api.delete(`/promotions/${id}`);
    return data;
  },
};
