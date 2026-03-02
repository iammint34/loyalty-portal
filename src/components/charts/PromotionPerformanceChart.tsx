import { Typography, Spin } from 'antd';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';

const { Text } = Typography;

interface PromotionPerformanceChartProps {
  data: Array<{ name: string; totalTransactions: number; uniqueCustomers: number }>;
  loading?: boolean;
}

export function PromotionPerformanceChart({ data, loading }: PromotionPerformanceChartProps) {
  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
      <Text strong style={{ display: 'block', marginBottom: 16 }}>Promotion Performance</Text>
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              fontSize={12}
              tickFormatter={(v: string) => v.length > 12 ? v.slice(0, 10) + '…' : v}
            />
            <YAxis fontSize={12} />
            <Tooltip />
            <Legend />
            <Bar dataKey="totalTransactions" name="Transactions" fill="#F57C00" />
            <Bar dataKey="uniqueCustomers" name="Unique Customers" fill="#4CAF50" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
