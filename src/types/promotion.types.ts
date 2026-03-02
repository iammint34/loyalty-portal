export interface PromotionRule {
  id: string;
  promotionId: string;
  minSpend: number;
  pointsAwarded: number;
  multiplier: number;
  dayOfWeek: string | null;
  createdAt: string;
}

export interface Promotion {
  id: string;
  name: string;
  description: string | null;
  type: 'standard' | 'multiplier' | 'bonus';
  isActive: boolean;
  startDate: string;
  endDate: string;
  rules: PromotionRule[];
  createdAt: string;
  updatedAt: string;
}

export interface PromotionListItem {
  id: string;
  name: string;
  description: string | null;
  type: 'standard' | 'multiplier' | 'bonus';
  isActive: boolean;
  startDate: string;
  endDate: string;
  rulesCount: number;
  createdAt: string;
  updatedAt: string;
}
