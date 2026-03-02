export interface RedemptionListItem {
  id: string;
  customerId: string;
  rewardId: string;
  pointsSpent: number;
  redemptionCode: string;
  status: 'active' | 'verified' | 'expired' | 'cancelled';
  redeemedAt: string;
  verifiedAt: string | null;
  expiresAt: string;
  createdAt: string;
  customer: {
    id: string;
    phoneNumber: string;
    firstName: string | null;
    lastName: string | null;
  };
  reward: {
    id: string;
    name: string;
    type: string;
    pointsCost: number;
  };
}
