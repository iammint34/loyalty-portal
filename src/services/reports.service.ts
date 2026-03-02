import { api } from './api';
import type {
  DashboardStats,
  PromotionStats,
  RewardStats,
  CustomerGrowthData,
  BranchStats,
} from '../types/report.types';

interface ReportParams {
  dateFrom?: string;
  dateTo?: string;
}

interface CustomerReportParams extends ReportParams {
  interval?: 'day' | 'week' | 'month';
}

export const reportsService = {
  async getDashboardStats(params?: ReportParams): Promise<{ data: DashboardStats }> {
    const { data } = await api.get('/reports/dashboard', { params });
    return data;
  },

  async getPromotionStats(params?: ReportParams): Promise<{ data: PromotionStats[] }> {
    const { data } = await api.get('/reports/promotions', { params });
    return data;
  },

  async getRewardStats(): Promise<{ data: RewardStats[] }> {
    const { data } = await api.get('/reports/rewards');
    return data;
  },

  async getCustomerGrowth(params?: CustomerReportParams): Promise<{ data: CustomerGrowthData }> {
    const { data } = await api.get('/reports/customers', { params });
    return data;
  },

  async getBranchStats(params?: ReportParams): Promise<{ data: BranchStats[] }> {
    const { data } = await api.get('/reports/branches', { params });
    return data;
  },
};
