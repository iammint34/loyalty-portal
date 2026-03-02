export interface Reward {
  id: string;
  name: string;
  description: string | null;
  type: 'free_item' | 'discount' | 'voucher';
  pointsCost: number;
  stockLimit: number | null;
  stockUsed: number;
  isActive: boolean;
  validFrom: string;
  validUntil: string;
  stockRemaining: number | null;
  totalRedemptions: number;
  createdAt: string;
  updatedAt: string;
}

export type RewardListItem = Reward;
