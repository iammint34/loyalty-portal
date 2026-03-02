export interface DashboardStats {
  totalCustomers: number;
  newCustomersThisMonth: number;
  customerGrowthPercent: number;
  totalPointsIssued: number;
  totalPointsRedeemed: number;
  pointsInCirculation: number;
  totalTransactions: number;
  transactionsThisPeriod: number;
  totalRedemptions: number;
  redemptionsThisPeriod: number;
  averageOrderAmount: number;
  topRewards: TopReward[];
  recentActivity: RecentActivity;
}

export interface TopReward {
  id: string;
  name: string;
  redemptions: number;
}

export interface RecentActivity {
  transactionsToday: number;
  redemptionsToday: number;
  pointsIssuedToday: number;
  newCustomersToday: number;
}

export interface PromotionStats {
  id: string;
  name: string;
  type: string;
  isActive: boolean;
  startDate: string;
  endDate: string;
  totalTransactions: number;
  totalPointsIssued: number;
  averageOrderAmount: number;
  uniqueCustomers: number;
}

export interface RewardStats {
  id: string;
  name: string;
  type: string;
  pointsCost: number;
  totalRedemptions: number;
  verifiedRedemptions: number;
  pendingRedemptions: number;
  expiredRedemptions: number;
  stockLimit: number | null;
  stockUsed: number;
  stockRemaining: number | null;
  totalPointsSpent: number;
}

export interface CustomerGrowthSummary {
  totalCustomers: number;
  activeCustomers: number;
  inactiveCustomers: number;
  averagePointsPerCustomer: number;
}

export interface CustomerGrowthTimeline {
  date: string;
  newCustomers: number;
  activeCustomers: number;
  transactions: number;
  pointsIssued: number;
}

export interface CustomerGrowthData {
  summary: CustomerGrowthSummary;
  timeline: CustomerGrowthTimeline[];
}

export interface BranchStats {
  branchCode: string;
  transactionCount: number;
  totalRevenue: number;
  totalPoints: number;
  averageOrderAmount: number;
}
