import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { Layout, Menu, Typography, Button, Avatar, Dropdown, ConfigProvider, theme } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  SwapOutlined,
  GiftOutlined,
  TagOutlined,
  CheckCircleOutlined,
  BarChartOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '../stores/auth.store';

const { Header, Sider, Content } = Layout;

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/customers', icon: <UserOutlined />, label: 'Customers' },
  { key: '/transactions', icon: <SwapOutlined />, label: 'Transactions' },
  { key: '/promotions', icon: <TagOutlined />, label: 'Promotions' },
  { key: '/rewards', icon: <GiftOutlined />, label: 'Rewards' },
  { key: '/redemptions', icon: <CheckCircleOutlined />, label: 'Redemptions' },
  { key: '/reports', icon: <BarChartOutlined />, label: 'Reports' },
  { key: '/settings', icon: <SettingOutlined />, label: 'Settings' },
];

function getSelectedKey(pathname: string): string {
  if (pathname === '/') return '/';
  const match = menuItems.find(
    (item) => item.key !== '/' && pathname.startsWith(item.key),
  );
  return match?.key || '/';
}

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const logout = useAuthStore((state) => state.logout);
  const admin = useAuthStore((state) => state.admin);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          components: {
            Menu: {
              itemBg: 'transparent',
              itemColor: 'rgba(255, 255, 255, 0.65)',
              itemHoverColor: '#ffffff',
              itemHoverBg: 'rgba(245, 124, 0, 0.15)',
              itemSelectedBg: 'rgba(245, 124, 0, 0.2)',
              itemSelectedColor: '#F57C00',
              iconSize: 18,
              itemHeight: 48,
            },
          },
        }}
      >
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          trigger={null}
          width={260}
          collapsedWidth={80}
          style={{
            background: '#1A1A2E',
            position: 'sticky',
            top: 0,
            height: '100vh',
            overflow: 'auto',
          }}
        >
          <div
            style={{
              padding: collapsed ? '20px 8px' : '20px 24px',
              textAlign: 'center',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              marginBottom: 8,
            }}
          >
            {collapsed ? (
              <Typography.Text
                strong
                style={{ color: '#F57C00', fontSize: 20 }}
              >
                CI
              </Typography.Text>
            ) : (
              <>
                <div style={{ lineHeight: 1.2, marginBottom: 4 }}>
                  <span style={{ color: '#FDD835', fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
                    CHIX
                  </span>{' '}
                  <span style={{ color: '#D32F2F', fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
                    INASAL
                  </span>
                </div>
                <Typography.Text style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase' }}>
                  Admin Portal
                </Typography.Text>
              </>
            )}
          </div>
          <Menu
            mode="inline"
            selectedKeys={[getSelectedKey(location.pathname)]}
            items={menuItems}
            onClick={({ key }) => navigate(key)}
            style={{ border: 'none', background: 'transparent' }}
          />
        </Sider>
      </ConfigProvider>
      <Layout>
        <Header
          style={{
            padding: '0 24px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 10,
            boxShadow: '0 1px 4px rgba(0, 0, 0, 0.06)',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: 18, width: 48, height: 48 }}
          />
          <Dropdown
            menu={{
              items: [
                {
                  key: 'logout',
                  icon: <LogoutOutlined />,
                  label: 'Logout',
                  onClick: handleLogout,
                },
              ],
            }}
            placement="bottomRight"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                cursor: 'pointer',
              }}
            >
              <Typography.Text strong>
                {admin?.email || 'Admin'}
              </Typography.Text>
              <Avatar
                style={{ backgroundColor: '#F57C00' }}
                icon={<UserOutlined />}
              />
            </div>
          </Dropdown>
        </Header>
        <Content style={{ margin: 24, minHeight: 280 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
