import { Spin, Typography } from 'antd';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const { Text } = Typography;

const COLORS = ['#D32F2F', '#F57C00', '#FDD835', '#4CAF50', '#2196F3', '#9C27B0'];

interface RewardBreakdownData {
  name: string;
  totalRedemptions: number;
}

interface RewardBreakdownChartProps {
  data: RewardBreakdownData[];
  loading?: boolean;
}

export function RewardBreakdownChart({ data, loading }: RewardBreakdownChartProps) {
  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
      <Text strong style={{ display: 'block', marginBottom: 16 }}>
        Rewards Breakdown
      </Text>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <Spin />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="totalRedemptions"
              nameKey="name"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
            >
              {data.map((_entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
