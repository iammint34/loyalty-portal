import { useState } from 'react';
import { Table, Typography, Card, Tag, Select, Space, Button, message, Popconfirm, Tooltip } from 'antd';
import { PlusOutlined, EditOutlined, StopOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { rewardsService } from '../../services/rewards.service';
import { RewardFormModal } from './RewardFormModal';
import type { RewardListItem } from '../../types/reward.types';

const typeColors: Record<string, string> = {
  free_item: 'green',
  discount: 'blue',
  voucher: 'purple',
};

const typeLabels: Record<string, string> = {
  free_item: 'Free Item',
  discount: 'Discount',
  voucher: 'Voucher',
};

export function RewardsListPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [isActive, setIsActive] = useState<boolean | undefined>();
  const [type, setType] = useState<string | undefined>();
  const [modal, setModal] = useState<{ open: boolean; rewardId?: string }>({
    open: false,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['rewards', { page, limit, isActive, type }],
    queryFn: () => rewardsService.getRewards({ page, limit, isActive, type }),
  });

  const deactivateMutation = useMutation({
    mutationFn: (id: string) => rewardsService.deleteReward(id),
    onSuccess: () => {
      message.success('Reward deactivated');
      queryClient.invalidateQueries({ queryKey: ['rewards'] });
    },
    onError: () => {
      message.error('Failed to deactivate reward');
    },
  });

  const handleModalSuccess = () => {
    setModal({ open: false });
    queryClient.invalidateQueries({ queryKey: ['rewards'] });
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      ellipsis: true,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (t: string) => (
        <Tag color={typeColors[t] || 'default'}>
          {typeLabels[t] || t}
        </Tag>
      ),
    },
    {
      title: 'Points Cost',
      dataIndex: 'pointsCost',
      key: 'pointsCost',
      render: (v: number) => v.toLocaleString(),
    },
    {
      title: 'Stock',
      key: 'stock',
      render: (_: unknown, record: RewardListItem) =>
        record.stockLimit
          ? `${record.stockRemaining ?? 0} / ${record.stockLimit}`
          : 'Unlimited',
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (active: boolean) => (
        <Tag color={active ? 'green' : 'red'}>
          {active ? 'Active' : 'Inactive'}
        </Tag>
      ),
    },
    {
      title: 'Valid Until',
      dataIndex: 'validUntil',
      key: 'validUntil',
      render: (d: string) => new Date(d).toLocaleDateString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: RewardListItem) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => setModal({ open: true, rewardId: record.id })}
            />
          </Tooltip>
          {record.isActive && (
            <Popconfirm
              title="Deactivate this reward?"
              onConfirm={() => deactivateMutation.mutate(record.id)}
              okText="Yes"
              cancelText="No"
            >
              <Tooltip title="Deactivate">
                <Button type="link" size="small" danger icon={<StopOutlined />} />
              </Tooltip>
            </Popconfirm>
          )}
        </Space>
      ),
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
          Rewards
        </Typography.Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModal({ open: true })}
        >
          Create Reward
        </Button>
      </div>
      <Card styles={{ body: { padding: 0 } }}>
        <div style={{ padding: 16 }}>
          <Space wrap>
            <Select
              placeholder="Filter by status"
              allowClear
              style={{ width: 160 }}
              value={isActive}
              onChange={(val) => {
                setIsActive(val);
                setPage(1);
              }}
              options={[
                { label: 'Active', value: true },
                { label: 'Inactive', value: false },
              ]}
            />
            <Select
              placeholder="Filter by type"
              allowClear
              style={{ width: 160 }}
              value={type}
              onChange={(val) => {
                setType(val);
                setPage(1);
              }}
              options={[
                { label: 'Free Item', value: 'free_item' },
                { label: 'Discount', value: 'discount' },
                { label: 'Voucher', value: 'voucher' },
              ]}
            />
          </Space>
        </div>
        <Table<RewardListItem>
          columns={columns}
          dataSource={data?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.meta?.total || 0,
            onChange: (p) => setPage(p),
            showTotal: (total) => `Total ${total} rewards`,
            style: { padding: '0 16px' },
          }}
        />
      </Card>
      <RewardFormModal
        open={modal.open}
        rewardId={modal.rewardId}
        onClose={() => setModal({ open: false })}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
}
