import { useState } from 'react';
import { Table, Typography, Input, Card, Tag } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { customersService } from '../../services/customers.service';
import type { Customer } from '../../types/customer.types';

const columns = [
  {
    title: 'Phone Number',
    dataIndex: 'phoneNumber',
    key: 'phoneNumber',
  },
  {
    title: 'First Name',
    dataIndex: 'firstName',
    key: 'firstName',
    render: (text: string | null) => text || '-',
  },
  {
    title: 'Last Name',
    dataIndex: 'lastName',
    key: 'lastName',
    render: (text: string | null) => text || '-',
  },
  {
    title: 'Available Points',
    dataIndex: 'availablePoints',
    key: 'availablePoints',
    sorter: true,
  },
  {
    title: 'Total Points',
    dataIndex: 'totalPoints',
    key: 'totalPoints',
    sorter: true,
  },
  {
    title: 'Status',
    dataIndex: 'isActive',
    key: 'isActive',
    render: (isActive: boolean) => (
      <Tag color={isActive ? 'green' : 'red'}>
        {isActive ? 'Active' : 'Inactive'}
      </Tag>
    ),
  },
  {
    title: 'Joined',
    dataIndex: 'createdAt',
    key: 'createdAt',
    render: (date: string) => new Date(date).toLocaleDateString(),
  },
];

export function CustomersListPage() {
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['customers', { page, limit, search }],
    queryFn: () => customersService.getCustomers({ page, limit, search }),
  });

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
          Customers
        </Typography.Title>
        <Input
          placeholder="Search by name or phone..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{ width: 300 }}
          allowClear
        />
      </div>
      <Card styles={{ body: { padding: 0 } }}>
        <Table<Customer>
          columns={columns}
          dataSource={data?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.meta?.total || 0,
            onChange: (p) => setPage(p),
            showTotal: (total) => `Total ${total} customers`,
            style: { padding: '0 16px' },
          }}
        />
      </Card>
    </div>
  );
}
