import { useState } from 'react';
import { Col, Row, Typography, Spin, Table, DatePicker } from 'antd';
import {
  UserOutlined,
  GiftOutlined,
  ShoppingCartOutlined,
  StarOutlined,
  RiseOutlined,
  CalendarOutlined,
  FireOutlined,
  TeamOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { reportsService } from '../../services/reports.service';
import type { DashboardStats, TopReward } from '../../types/report.types';
import {
  TransactionsTrendChart,
  RewardBreakdownChart,
  BranchBarChart,
  PointsEconomyCard,
} from '../../components/charts';

const { Text, Title } = Typography;
const { RangePicker } = DatePicker;

function StatCard({
  title,
  value,
  icon,
  bg,
  color,
  trend,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  bg: string;
  color: string;
  trend?: { value: number; label: string };
}) {
  const textMuted =
    color === '#fff' ? 'rgba(255,255,255,0.75)' : 'rgba(62,39,35,0.65)';

  return (
    <div
      style={{
        background: bg,
        borderRadius: 12,
        padding: '24px 20px',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 120,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 16,
          right: 16,
          width: 48,
          height: 48,
          borderRadius: 12,
          background: 'rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color,
        }}
      >
        {icon}
      </div>
      <Text style={{ color: textMuted, fontSize: 13, display: 'block', marginBottom: 8 }}>
        {title}
      </Text>
      <Text style={{ color, fontSize: 32, fontWeight: 700, lineHeight: 1 }}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </Text>
      {trend && (
        <div style={{ marginTop: 8 }}>
          {trend.value >= 0 ? (
            <ArrowUpOutlined style={{ color: color === '#fff' ? '#a5d6a7' : '#4CAF50', fontSize: 12 }} />
          ) : (
            <ArrowDownOutlined style={{ color: color === '#fff' ? '#ef9a9a' : '#f44336', fontSize: 12 }} />
          )}
          <Text
            style={{
              color: trend.value >= 0
                ? (color === '#fff' ? '#a5d6a7' : '#4CAF50')
                : (color === '#fff' ? '#ef9a9a' : '#f44336'),
              fontSize: 12,
              marginLeft: 4,
            }}
          >
            {trend.value >= 0 ? '+' : ''}{trend.value}% {trend.label}
          </Text>
        </div>
      )}
    </div>
  );
}

function TodayCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 10,
        padding: '16px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: '#FFF3E0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F57C00',
          fontSize: 18,
        }}
      >
        {icon}
      </div>
      <div>
        <Text style={{ color: '#999', fontSize: 12, display: 'block' }}>{label}</Text>
        <Text style={{ fontSize: 20, fontWeight: 700 }}>{value.toLocaleString()}</Text>
      </div>
    </div>
  );
}

const topRewardsColumns = [
  {
    title: '#',
    key: 'rank',
    width: 40,
    render: (_: unknown, __: unknown, index: number) => index + 1,
  },
  { title: 'Reward', dataIndex: 'name', key: 'name' },
  {
    title: 'Redemptions',
    dataIndex: 'redemptions',
    key: 'redemptions',
    width: 120,
    render: (v: number) => v.toLocaleString(),
  },
];

export function DashboardPage() {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null);

  const dateParams = dateRange
    ? { dateFrom: dateRange[0].format('YYYY-MM-DD'), dateTo: dateRange[1].format('YYYY-MM-DD') }
    : undefined;

  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['dashboard-stats', dateParams],
    queryFn: async () => {
      const res = await reportsService.getDashboardStats(dateParams);
      return res.data;
    },
  });

  const { data: growthData, isLoading: growthLoading } = useQuery({
    queryKey: ['dashboard-growth', dateParams],
    queryFn: async () => {
      const res = await reportsService.getCustomerGrowth({ ...dateParams, interval: 'day' });
      return res.data;
    },
  });

  const { data: branchData, isLoading: branchLoading } = useQuery({
    queryKey: ['dashboard-branches', dateParams],
    queryFn: async () => {
      const res = await reportsService.getBranchStats(dateParams);
      return res.data;
    },
  });

  const { data: rewardData, isLoading: rewardLoading } = useQuery({
    queryKey: ['dashboard-rewards'],
    queryFn: async () => {
      const res = await reportsService.getRewardStats();
      return res.data;
    },
  });

  if (isLoading || !stats) {
    return (
      <div style={{ textAlign: 'center', padding: 80 }}>
        <Spin size="large" />
      </div>
    );
  }

  const mainStats = [
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: <UserOutlined style={{ fontSize: 24 }} />,
      bg: '#F57C00',
      color: '#fff',
      trend: { value: stats.customerGrowthPercent, label: 'vs last month' },
    },
    {
      title: 'Total Transactions',
      value: stats.totalTransactions,
      icon: <ShoppingCartOutlined style={{ fontSize: 24 }} />,
      bg: '#FDD835',
      color: '#3E2723',
    },
    {
      title: 'Points Issued',
      value: stats.totalPointsIssued,
      icon: <StarOutlined style={{ fontSize: 24 }} />,
      bg: '#D32F2F',
      color: '#fff',
    },
    {
      title: 'Redemptions',
      value: stats.totalRedemptions,
      icon: <GiftOutlined style={{ fontSize: 24 }} />,
      bg: '#3E2723',
      color: '#fff',
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Dashboard</Title>
        <RangePicker
          value={dateRange}
          onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)}
          allowClear
        />
      </div>

      <Row gutter={[16, 16]}>
        {mainStats.map((stat) => (
          <Col xs={24} sm={12} lg={6} key={stat.title}>
            <StatCard {...stat} />
          </Col>
        ))}
      </Row>

      <Title level={5} style={{ marginTop: 28, marginBottom: 14 }}>Today</Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <TodayCard
            label="Transactions"
            value={stats.recentActivity.transactionsToday}
            icon={<CalendarOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <TodayCard
            label="Redemptions"
            value={stats.recentActivity.redemptionsToday}
            icon={<GiftOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <TodayCard
            label="New Customers"
            value={stats.recentActivity.newCustomersToday}
            icon={<TeamOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <TodayCard
            label="Points Issued"
            value={stats.recentActivity.pointsIssuedToday}
            icon={<FireOutlined />}
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 28 }}>
        <Col xs={24} lg={14}>
          <TransactionsTrendChart
            data={growthData?.timeline || []}
            loading={growthLoading}
          />
        </Col>
        <Col xs={24} lg={10}>
          <RewardBreakdownChart
            data={rewardData || []}
            loading={rewardLoading}
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={10}>
          <BranchBarChart
            data={branchData || []}
            loading={branchLoading}
          />
        </Col>
        <Col xs={24} lg={14}>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <PointsEconomyCard
                issued={stats.totalPointsIssued}
                redeemed={stats.totalPointsRedeemed}
                circulation={stats.pointsInCirculation}
              />
            </Col>
            <Col xs={24} md={12}>
              <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
                <Text strong style={{ display: 'block', marginBottom: 16 }}>Engagement</Text>
                <div style={{ marginBottom: 16 }}>
                  <Text type="secondary" style={{ fontSize: 12 }}>Avg Order</Text>
                  <br />
                  <Text strong style={{ fontSize: 20 }}>
                    {stats.averageOrderAmount.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Text>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <Text type="secondary" style={{ fontSize: 12 }}>Transactions (Period)</Text>
                  <br />
                  <Text strong style={{ fontSize: 20 }}>
                    {stats.transactionsThisPeriod.toLocaleString()}
                  </Text>
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: 12 }}>Redemptions (Period)</Text>
                  <br />
                  <Text strong style={{ fontSize: 20 }}>
                    {stats.redemptionsThisPeriod.toLocaleString()}
                  </Text>
                </div>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <RiseOutlined style={{ color: '#F57C00' }} />
              <Text strong>Top Rewards</Text>
            </div>
            <Table<TopReward>
              columns={topRewardsColumns}
              dataSource={stats.topRewards}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </div>
        </Col>
        <Col xs={24} lg={12}>
          <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
            <Text strong style={{ display: 'block', marginBottom: 16 }}>Period Summary</Text>
            <Row gutter={[12, 12]}>
              <Col span={12}>
                <Text type="secondary" style={{ fontSize: 12 }}>New Customers (Month)</Text>
                <br />
                <Text strong style={{ fontSize: 18 }}>
                  {stats.newCustomersThisMonth.toLocaleString()}
                </Text>
                <Text
                  style={{
                    marginLeft: 8,
                    fontSize: 12,
                    color: stats.customerGrowthPercent >= 0 ? '#52c41a' : '#ff4d4f',
                  }}
                >
                  {stats.customerGrowthPercent >= 0 ? '+' : ''}
                  {stats.customerGrowthPercent}%
                </Text>
              </Col>
              <Col span={12}>
                <Text type="secondary" style={{ fontSize: 12 }}>Avg Order</Text>
                <br />
                <Text strong style={{ fontSize: 18 }}>
                  {stats.averageOrderAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Text>
              </Col>
              <Col span={12}>
                <Text type="secondary" style={{ fontSize: 12 }}>Transactions (Period)</Text>
                <br />
                <Text strong style={{ fontSize: 18 }}>
                  {stats.transactionsThisPeriod.toLocaleString()}
                </Text>
              </Col>
              <Col span={12}>
                <Text type="secondary" style={{ fontSize: 12 }}>Points in Circulation</Text>
                <br />
                <Text strong style={{ fontSize: 18 }}>
                  {stats.pointsInCirculation.toLocaleString()}
                </Text>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </div>
  );
}
