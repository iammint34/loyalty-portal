import { api } from './api';

interface Transaction {
  id: string;
  posTransactionRef: string;
  orderAmount: number;
  pointsEarned: number;
  branchCode: string | null;
  status: string;
  customerId: string | null;
  customer: {
    id: string;
    phoneNumber: string;
    firstName: string | null;
    lastName: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface PaginatedResponse {
  data: Transaction[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface GetTransactionsParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  status?: string;
  branchCode?: string;
  dateFrom?: string;
  dateTo?: string;
}

export const transactionsService = {
  async getTransactions(params: GetTransactionsParams): Promise<PaginatedResponse> {
    const { data } = await api.get('/transactions', { params });
    return data;
  },

  async getTransaction(id: string): Promise<{ data: Transaction }> {
    const { data } = await api.get(`/transactions/${id}`);
    return data;
  },
};
