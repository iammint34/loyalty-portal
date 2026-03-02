import { Spin, Typography } from 'antd';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const { Text } = Typography;

interface BranchBarData {
  branchCode: string;
  transactionCount: number;
  totalRevenue: number;
}

interface BranchBarChartProps {
  data: BranchBarData[];
  loading?: boolean;
}

export function BranchBarChart({ data, loading }: BranchBarChartProps) {
  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
      <Text strong style={{ display: 'block', marginBottom: 16 }}>
        Top Branches
      </Text>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <Spin />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis type="category" dataKey="branchCode" width={80} />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="transactionCount"
              name="Transactions"
              fill="#F57C00"
            />
            <Bar
              dataKey="totalRevenue"
              name="Revenue"
              fill="#D32F2F"
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
