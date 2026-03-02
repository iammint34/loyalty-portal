import { useState } from 'react';
import { Table, Typography, Card, Tag, Select, Space, Button, message, Popconfirm, DatePicker, Tooltip } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { redemptionsService } from '../../services/redemptions.service';
import type { RedemptionListItem } from '../../types/redemption.types';

const { RangePicker } = DatePicker;

const statusColors: Record<string, string> = {
  active: 'blue',
  verified: 'green',
  expired: 'red',
  cancelled: 'default',
};

const typeLabels: Record<string, string> = {
  free_item: 'Free Item',
  discount: 'Discount',
  voucher: 'Voucher',
};

export function RedemptionsListPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [status, setStatus] = useState<string | undefined>();
  const [dateRange, setDateRange] = useState<[string, string] | undefined>();

  const { data, isLoading } = useQuery({
    queryKey: ['redemptions', { page, limit, status, dateFrom: dateRange?.[0], dateTo: dateRange?.[1] }],
    queryFn: () =>
      redemptionsService.getRedemptions({
        page,
        limit,
        status,
        dateFrom: dateRange?.[0],
        dateTo: dateRange?.[1],
      }),
  });

  const verifyMutation = useMutation({
    mutationFn: (id: string) => redemptionsService.verifyRedemption(id),
    onSuccess: () => {
      message.success('Redemption verified');
      queryClient.invalidateQueries({ queryKey: ['redemptions'] });
    },
    onError: () => {
      message.error('Failed to verify redemption');
    },
  });

  const isExpired = (record: RedemptionListItem) =>
    new Date() > new Date(record.expiresAt);

  const columns = [
    {
      title: 'Code',
      dataIndex: 'redemptionCode',
      key: 'redemptionCode',
      render: (code: string) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{code}</span>
      ),
    },
    {
      title: 'Customer',
      key: 'customer',
      render: (_: unknown, record: RedemptionListItem) => {
        const c = record.customer;
        const name = [c.firstName, c.lastName].filter(Boolean).join(' ');
        return name || c.phoneNumber;
      },
    },
    {
      title: 'Reward',
      key: 'reward',
      render: (_: unknown, record: RedemptionListItem) => (
        <Space>
          <span>{record.reward.name}</span>
          <Tag>{typeLabels[record.reward.type] || record.reward.type}</Tag>
        </Space>
      ),
    },
    {
      title: 'Points',
      dataIndex: 'pointsSpent',
      key: 'pointsSpent',
      render: (v: number) => v.toLocaleString(),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => (
        <Tag color={statusColors[s] || 'default'}>
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Redeemed',
      dataIndex: 'redeemedAt',
      key: 'redeemedAt',
      render: (d: string) => new Date(d).toLocaleString(),
    },
    {
      title: 'Expires',
      dataIndex: 'expiresAt',
      key: 'expiresAt',
      render: (d: string) => new Date(d).toLocaleString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: RedemptionListItem) => {
        if (record.status !== 'active' || isExpired(record)) return null;
        return (
          <Popconfirm
            title="Verify this redemption?"
            description="This will mark the reward as used."
            onConfirm={() => verifyMutation.mutate(record.id)}
            okText="Verify"
            cancelText="Cancel"
          >
            <Tooltip title="Verify">
              <Button
                type="primary"
                size="small"
                icon={<CheckCircleOutlined />}
                loading={verifyMutation.isPending}
              />
            </Tooltip>
          </Popconfirm>
        );
      },
    },
  ];

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Typography.Title level={3} style={{ margin: 0 }}>
          Redemptions
        </Typography.Title>
      </div>
      <Card styles={{ body: { padding: 0 } }}>
        <div style={{ padding: 16 }}>
          <Space wrap>
            <Select
              placeholder="Filter by status"
              allowClear
              style={{ width: 160 }}
              value={status}
              onChange={(val) => {
                setStatus(val);
                setPage(1);
              }}
              options={[
                { label: 'Active', value: 'active' },
                { label: 'Verified', value: 'verified' },
                { label: 'Expired', value: 'expired' },
                { label: 'Cancelled', value: 'cancelled' },
              ]}
            />
            <RangePicker
              onChange={(dates) => {
                if (dates && dates[0] && dates[1]) {
                  setDateRange([
                    dates[0].toISOString(),
                    dates[1].toISOString(),
                  ]);
                } else {
                  setDateRange(undefined);
                }
                setPage(1);
              }}
            />
          </Space>
        </div>
        <Table<RedemptionListItem>
          columns={columns}
          dataSource={data?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.meta?.total || 0,
            onChange: (p) => setPage(p),
            showTotal: (total) => `Total ${total} redemptions`,
            style: { padding: '0 16px' },
          }}
        />
      </Card>
    </div>
  );
}
