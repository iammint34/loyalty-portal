export interface Customer {
  id: string;
  phoneNumber: string;
  firstName: string | null;
  lastName: string | null;
  totalPoints: number;
  availablePoints: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}
