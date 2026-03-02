import { api } from './api';
import type { Customer, PaginatedResponse } from '../types/customer.types';

interface GetCustomersParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export const customersService = {
  async getCustomers(params: GetCustomersParams): Promise<PaginatedResponse<Customer>> {
    const { data } = await api.get('/customers', { params });
    return data;
  },

  async getCustomer(id: string): Promise<{ data: Customer }> {
    const { data } = await api.get(`/customers/${id}`);
    return data;
  },
};
