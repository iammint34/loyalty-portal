import { Typography, Spin } from 'antd';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

const { Text } = Typography;

interface RewardPopularityChartProps {
  data: Array<{ name: string; totalRedemptions: number; totalPointsSpent: number }>;
  loading?: boolean;
}

export function RewardPopularityChart({ data, loading }: RewardPopularityChartProps) {
  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
      <Text strong style={{ display: 'block', marginBottom: 16 }}>Reward Popularity</Text>
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" fontSize={12} />
            <YAxis
              type="category"
              dataKey="name"
              width={120}
              fontSize={12}
              tickFormatter={(v: string) => v.length > 16 ? v.slice(0, 14) + '…' : v}
            />
            <Tooltip />
            <Bar dataKey="totalRedemptions" name="Redemptions" fill="#D32F2F" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
