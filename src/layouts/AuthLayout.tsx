import { Outlet } from 'react-router';
import { Layout, Typography } from 'antd';

export function AuthLayout() {
  return (
    <Layout
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #F57C00, #D32F2F)',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.12) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ textAlign: 'center', marginBottom: 32, position: 'relative', zIndex: 1 }}>
        <div style={{ marginBottom: 8 }}>
          <span style={{ color: '#FDD835', fontSize: 36, fontWeight: 700, letterSpacing: 3 }}>
            CHIX
          </span>{' '}
          <span style={{ color: '#ffffff', fontSize: 36, fontWeight: 700, letterSpacing: 3 }}>
            INASAL
          </span>
        </div>
        <Typography.Text
          style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 12,
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          Loyalty Rewards Admin
        </Typography.Text>
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Outlet />
      </div>
    </Layout>
  );
}
