import { useState } from 'react';
import { Table, Typography, Card, Tag, Select, Input, DatePicker, Space } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { transactionsService } from '../../services/transactions.service';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const statusColors: Record<string, string> = {
  pending: 'orange',
  completed: 'green',
  expired: 'red',
};

const columns = [
  {
    title: 'POS Ref',
    dataIndex: 'posTransactionRef',
    key: 'posTransactionRef',
    ellipsis: true,
  },
  {
    title: 'Customer',
    dataIndex: 'customer',
    key: 'customer',
    render: (customer: { phoneNumber: string; firstName: string | null; lastName: string | null } | null) =>
      customer
        ? `${customer.firstName || ''} ${customer.lastName || ''}`.trim() || customer.phoneNumber
        : '-',
  },
  {
    title: 'Amount',
    dataIndex: 'orderAmount',
    key: 'orderAmount',
    render: (amount: number) => `PHP ${amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
    sorter: true,
  },
  {
    title: 'Points',
    dataIndex: 'pointsEarned',
    key: 'pointsEarned',
    render: (points: number) => (points > 0 ? `+${points}` : '-'),
  },
  {
    title: 'Branch',
    dataIndex: 'branchCode',
    key: 'branchCode',
    render: (code: string | null) => code || '-',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => (
      <Tag color={statusColors[status] || 'default'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Tag>
    ),
  },
  {
    title: 'Date',
    dataIndex: 'createdAt',
    key: 'createdAt',
    render: (date: string) => new Date(date).toLocaleString(),
    sorter: true,
  },
];

export function TransactionsListPage() {
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [status, setStatus] = useState<string | undefined>();
  const [branchCode, setBranchCode] = useState('');
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['transactions', { page, limit, status, branchCode, dateFrom: dateRange?.[0], dateTo: dateRange?.[1] }],
    queryFn: () =>
      transactionsService.getTransactions({
        page,
        limit,
        status,
        branchCode: branchCode || undefined,
        dateFrom: dateRange?.[0],
        dateTo: dateRange?.[1],
      }),
  });

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Typography.Title level={3} style={{ margin: 0 }}>
          Transactions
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
                { label: 'Pending', value: 'pending' },
                { label: 'Completed', value: 'completed' },
                { label: 'Expired', value: 'expired' },
              ]}
            />
            <Input
              placeholder="Branch code"
              value={branchCode}
              onChange={(e) => {
                setBranchCode(e.target.value);
                setPage(1);
              }}
              style={{ width: 160 }}
              allowClear
            />
            <RangePicker
              onChange={(dates) => {
                if (dates && dates[0] && dates[1]) {
                  setDateRange([
                    dayjs(dates[0]).format('YYYY-MM-DD'),
                    dayjs(dates[1]).format('YYYY-MM-DD'),
                  ]);
                } else {
                  setDateRange(null);
                }
                setPage(1);
              }}
            />
          </Space>
        </div>
        <Table
          columns={columns}
          dataSource={data?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.meta?.total || 0,
            onChange: (p) => setPage(p),
            showTotal: (total) => `Total ${total} transactions`,
            style: { padding: '0 16px' },
          }}
        />
      </Card>
    </div>
  );
}
