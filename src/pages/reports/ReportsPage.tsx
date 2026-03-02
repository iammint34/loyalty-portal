import { useState } from 'react';
import {
  Typography,
  Tabs,
  Table,
  DatePicker,
  Select,
  Row,
  Col,
  Spin,
  Tag,
  Space,
} from 'antd';
import { useQuery } from '@tanstack/react-query';
import { reportsService } from '../../services/reports.service';
import type {
  PromotionStats,
  RewardStats,
  CustomerGrowthData,
} from '../../types/report.types';
import {
  PromotionPerformanceChart,
  RewardPopularityChart,
  CustomerGrowthChart,
} from '../../components/charts';
import type { Dayjs } from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

function PromotionsTab() {
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs] | null>(null);

  const params = dateRange
    ? {
        dateFrom: dateRange[0].format('YYYY-MM-DD'),
        dateTo: dateRange[1].format('YYYY-MM-DD'),
      }
    : undefined;

  const { data, isLoading } = useQuery({
    queryKey: ['report-promotions', params],
    queryFn: async () => {
      const res = await reportsService.getPromotionStats(params);
      return res.data;
    },
  });

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 110,
      render: (v: string) => <Tag>{v}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 90,
      render: (v: boolean) => (
        <Tag color={v ? 'green' : 'default'}>{v ? 'Active' : 'Inactive'}</Tag>
      ),
    },
    {
      title: 'Transactions',
      dataIndex: 'totalTransactions',
      key: 'totalTransactions',
      width: 120,
      render: (v: number) => v.toLocaleString(),
    },
    {
      title: 'Points Issued',
      dataIndex: 'totalPointsIssued',
      key: 'totalPointsIssued',
      width: 130,
      render: (v: number) => v.toLocaleString(),
    },
    {
      title: 'Avg Order',
      dataIndex: 'averageOrderAmount',
      key: 'averageOrderAmount',
      width: 110,
      render: (v: number) => v.toFixed(2),
    },
    {
      title: 'Unique Customers',
      dataIndex: 'uniqueCustomers',
      key: 'uniqueCustomers',
      width: 150,
      render: (v: number) => v.toLocaleString(),
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <RangePicker
          onChange={(dates) =>
            setDateRange(dates as [Dayjs, Dayjs] | null)
          }
        />
      </Space>
      <PromotionPerformanceChart data={data || []} loading={isLoading} />
      <Table<PromotionStats>
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={isLoading}
        pagination={false}
        scroll={{ x: 800 }}
      />
    </div>
  );
}

function RewardsTab() {
  const { data, isLoading } = useQuery({
    queryKey: ['report-rewards'],
    queryFn: async () => {
      const res = await reportsService.getRewardStats();
      return res.data;
    },
  });

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (v: string) => <Tag>{v}</Tag>,
    },
    {
      title: 'Total',
      dataIndex: 'totalRedemptions',
      key: 'totalRedemptions',
      width: 80,
    },
    {
      title: 'Verified',
      dataIndex: 'verifiedRedemptions',
      key: 'verifiedRedemptions',
      width: 90,
      render: (v: number) => <Text type="success">{v}</Text>,
    },
    {
      title: 'Pending',
      dataIndex: 'pendingRedemptions',
      key: 'pendingRedemptions',
      width: 90,
      render: (v: number) => <Text type="warning">{v}</Text>,
    },
    {
      title: 'Expired',
      dataIndex: 'expiredRedemptions',
      key: 'expiredRedemptions',
      width: 90,
      render: (v: number) => <Text type="secondary">{v}</Text>,
    },
    {
      title: 'Stock',
      key: 'stock',
      width: 100,
      render: (_: unknown, r: RewardStats) =>
        r.stockLimit ? `${r.stockUsed} / ${r.stockLimit}` : 'Unlimited',
    },
    {
      title: 'Points Spent',
      dataIndex: 'totalPointsSpent',
      key: 'totalPointsSpent',
      width: 120,
      render: (v: number) => v.toLocaleString(),
    },
  ];

  return (
    <div>
      <RewardPopularityChart data={data || []} loading={isLoading} />
      <Table<RewardStats>
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={isLoading}
        pagination={false}
        scroll={{ x: 800 }}
      />
    </div>
  );
}

function CustomersTab() {
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs] | null>(null);
  const [interval, setInterval] = useState<'day' | 'week' | 'month'>('day');

  const params = {
    interval,
    ...(dateRange
      ? {
          dateFrom: dateRange[0].format('YYYY-MM-DD'),
          dateTo: dateRange[1].format('YYYY-MM-DD'),
        }
      : {}),
  };

  const { data, isLoading } = useQuery<CustomerGrowthData>({
    queryKey: ['report-customers', params],
    queryFn: async () => {
      const res = await reportsService.getCustomerGrowth(params);
      return res.data;
    },
  });

  const timelineColumns = [
    { title: 'Date', dataIndex: 'date', key: 'date' },
    {
      title: 'New Customers',
      dataIndex: 'newCustomers',
      key: 'newCustomers',
      width: 140,
    },
    {
      title: 'Active Customers',
      dataIndex: 'activeCustomers',
      key: 'activeCustomers',
      width: 150,
    },
    {
      title: 'Transactions',
      dataIndex: 'transactions',
      key: 'transactions',
      width: 120,
    },
    {
      title: 'Points Issued',
      dataIndex: 'pointsIssued',
      key: 'pointsIssued',
      width: 130,
      render: (v: number) => v.toLocaleString(),
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <RangePicker
          onChange={(dates) =>
            setDateRange(dates as [Dayjs, Dayjs] | null)
          }
        />
        <Select
          value={interval}
          onChange={setInterval}
          style={{ width: 120 }}
          options={[
            { label: 'Daily', value: 'day' },
            { label: 'Weekly', value: 'week' },
            { label: 'Monthly', value: 'month' },
          ]}
        />
      </Space>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <Spin />
        </div>
      ) : data ? (
        <>
          <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
            {[
              { label: 'Total Customers', value: data.summary.totalCustomers },
              { label: 'Active Customers', value: data.summary.activeCustomers },
              { label: 'Inactive Customers', value: data.summary.inactiveCustomers },
              { label: 'Avg Points / Customer', value: data.summary.averagePointsPerCustomer },
            ].map((card) => (
              <Col xs={24} sm={12} lg={6} key={card.label}>
                <div
                  style={{
                    background: '#fff',
                    border: '1px solid #f0f0f0',
                    borderRadius: 10,
                    padding: '14px 18px',
                  }}
                >
                  <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>
                    {card.label}
                  </Text>
                  <Text strong style={{ fontSize: 22 }}>
                    {card.value.toLocaleString()}
                  </Text>
                </div>
              </Col>
            ))}
          </Row>
          <CustomerGrowthChart data={data.timeline} />
          <Table
            columns={timelineColumns}
            dataSource={data.timeline}
            rowKey="date"
            pagination={{ pageSize: 15 }}
            scroll={{ x: 600 }}
          />
        </>
      ) : null}
    </div>
  );
}

export function ReportsPage() {
  const items = [
    { key: 'promotions', label: 'Promotions', children: <PromotionsTab /> },
    { key: 'rewards', label: 'Rewards', children: <RewardsTab /> },
    { key: 'customers', label: 'Customers', children: <CustomersTab /> },
  ];

  return (
    <div>
      <Title level={3} style={{ marginBottom: 24 }}>Reports</Title>
      <Tabs defaultActiveKey="promotions" items={items} />
    </div>
  );
}
