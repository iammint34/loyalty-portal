import { Spin, Typography } from 'antd';

const { Text } = Typography;

interface PointsEconomyCardProps {
  issued: number;
  redeemed: number;
  circulation: number;
  loading?: boolean;
}

interface StatRowProps {
  label: string;
  value: number;
  color: string;
}

function StatRow({ label, value, color }: StatRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 0',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: color,
            display: 'inline-block',
            flexShrink: 0,
          }}
        />
        <Text type="secondary">{label}</Text>
      </div>
      <Text strong style={{ fontSize: 16 }}>
        {value.toLocaleString()}
      </Text>
    </div>
  );
}

export function PointsEconomyCard({
  issued,
  redeemed,
  circulation,
  loading,
}: PointsEconomyCardProps) {
  const redeemRatio = issued > 0 ? Math.min((redeemed / issued) * 100, 100) : 0;

  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
      <Text strong style={{ display: 'block', marginBottom: 16 }}>
        Points Economy
      </Text>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <Spin />
        </div>
      ) : (
        <>
          <StatRow label="Issued" value={issued} color="#4CAF50" />
          <StatRow label="Redeemed" value={redeemed} color="#D32F2F" />
          <StatRow label="In Circulation" value={circulation} color="#F57C00" />

          <div style={{ marginTop: 16 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <Text style={{ fontSize: 12, color: '#999' }}>Redemption Rate</Text>
              <Text style={{ fontSize: 12, color: '#999' }}>
                {redeemRatio.toFixed(1)}%
              </Text>
            </div>
            <div
              style={{
                width: '100%',
                height: 8,
                borderRadius: 4,
                background: '#f0f0f0',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${redeemRatio}%`,
                  height: '100%',
                  borderRadius: 4,
                  background: 'linear-gradient(90deg, #D32F2F, #F57C00)',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
