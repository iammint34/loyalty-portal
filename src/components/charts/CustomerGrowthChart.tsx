import { Typography, Spin } from 'antd';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import dayjs from 'dayjs';

const { Text } = Typography;

interface CustomerGrowthChartProps {
  data: Array<{ date: string; newCustomers: number; activeCustomers: number }>;
  loading?: boolean;
}

export function CustomerGrowthChart({ data, loading }: CustomerGrowthChartProps) {
  const formatDate = (value: unknown) => {
    const d = dayjs(String(value));
    return d.isValid() ? d.format('MMM D') : String(value);
  };

  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
      <Text strong style={{ display: 'block', marginBottom: 16 }}>Customer Growth</Text>
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tickFormatter={formatDate} fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip labelFormatter={formatDate} />
            <Legend />
            <Line
              type="monotone"
              dataKey="newCustomers"
              name="New Customers"
              stroke="#F57C00"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="activeCustomers"
              name="Active Customers"
              stroke="#4CAF50"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
