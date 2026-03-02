import { useState } from 'react';
import { Table, Typography, Card, Tag, Select, Space, Button, message, Popconfirm, Tooltip } from 'antd';
import { PlusOutlined, EditOutlined, StopOutlined, EyeOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { promotionsService } from '../../services/promotions.service';
import { PromotionFormModal } from './PromotionFormModal';
import type { PromotionListItem } from '../../types/promotion.types';

const typeColors: Record<string, string> = {
  standard: 'blue',
  multiplier: 'purple',
  bonus: 'orange',
};

export function PromotionsListPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [isActive, setIsActive] = useState<boolean | undefined>();
  const [type, setType] = useState<string | undefined>();
  const [modal, setModal] = useState<{ open: boolean; promotionId?: string }>({
    open: false,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['promotions', { page, limit, isActive, type }],
    queryFn: () => promotionsService.getPromotions({ page, limit, isActive, type }),
  });

  const deactivateMutation = useMutation({
    mutationFn: (id: string) => promotionsService.deletePromotion(id),
    onSuccess: () => {
      message.success('Promotion deactivated');
      queryClient.invalidateQueries({ queryKey: ['promotions'] });
    },
    onError: () => {
      message.error('Failed to deactivate promotion');
    },
  });

  const handleModalSuccess = () => {
    setModal({ open: false });
    queryClient.invalidateQueries({ queryKey: ['promotions'] });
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
          {t.charAt(0).toUpperCase() + t.slice(1)}
        </Tag>
      ),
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
      title: 'Date Range',
      key: 'dateRange',
      render: (_: unknown, record: PromotionListItem) =>
        `${new Date(record.startDate).toLocaleDateString()} - ${new Date(record.endDate).toLocaleDateString()}`,
    },
    {
      title: 'Rules',
      dataIndex: 'rulesCount',
      key: 'rulesCount',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: PromotionListItem) => (
        <Space>
          <Tooltip title="View">
            <Button
              type="link"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => setModal({ open: true, promotionId: record.id })}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => setModal({ open: true, promotionId: record.id })}
            />
          </Tooltip>
          {record.isActive && (
            <Popconfirm
              title="Deactivate this promotion?"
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
          Promotions
        </Typography.Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModal({ open: true })}
        >
          Create Promotion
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
                { label: 'Standard', value: 'standard' },
                { label: 'Multiplier', value: 'multiplier' },
                { label: 'Bonus', value: 'bonus' },
              ]}
            />
          </Space>
        </div>
        <Table<PromotionListItem>
          columns={columns}
          dataSource={data?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.meta?.total || 0,
            onChange: (p) => setPage(p),
            showTotal: (total) => `Total ${total} promotions`,
            style: { padding: '0 16px' },
          }}
        />
      </Card>
      <PromotionFormModal
        open={modal.open}
        promotionId={modal.promotionId}
        onClose={() => setModal({ open: false })}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
}
