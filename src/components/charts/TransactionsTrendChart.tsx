import { Spin, Typography } from 'antd';
import dayjs from 'dayjs';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const { Text } = Typography;

interface TransactionsTrendData {
  date: string;
  transactions: number;
  pointsIssued: number;
}

interface TransactionsTrendChartProps {
  data: TransactionsTrendData[];
  loading?: boolean;
}

export function TransactionsTrendChart({ data, loading }: TransactionsTrendChartProps) {
  const formatDate = (value: unknown) => {
    const d = dayjs(String(value));
    return d.isValid() ? d.format('MMM D') : String(value);
  };

  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
      <Text strong style={{ display: 'block', marginBottom: 16 }}>
        Transaction Trends
      </Text>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <Spin />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="gradTransactions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F57C00" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#F57C00" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradPointsIssued" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D32F2F" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#D32F2F" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tickFormatter={formatDate} />
            <YAxis />
            <Tooltip labelFormatter={formatDate} />
            <Legend />
            <Area
              type="monotone"
              dataKey="transactions"
              name="Transactions"
              stroke="#F57C00"
              fill="url(#gradTransactions)"
            />
            <Area
              type="monotone"
              dataKey="pointsIssued"
              name="Points Issued"
              stroke="#D32F2F"
              fill="url(#gradPointsIssued)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
