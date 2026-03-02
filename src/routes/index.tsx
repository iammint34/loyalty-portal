import { createBrowserRouter, Navigate } from 'react-router';
import { AdminLayout } from '../layouts/AdminLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { LoginPage } from '../pages/auth/LoginPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { CustomersListPage } from '../pages/customers/CustomersListPage';
import { TransactionsListPage } from '../pages/transactions/TransactionsListPage';
import { PromotionsListPage } from '../pages/promotions/PromotionsListPage';
import { RewardsListPage } from '../pages/rewards/RewardsListPage';
import { RedemptionsListPage } from '../pages/redemptions/RedemptionsListPage';
import { ReportsPage } from '../pages/reports/ReportsPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <AuthLayout />,
    children: [{ index: true, element: <LoginPage /> }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <AdminLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'customers', element: <CustomersListPage /> },
          { path: 'transactions', element: <TransactionsListPage /> },
          { path: 'promotions', element: <PromotionsListPage /> },
          { path: 'rewards', element: <RewardsListPage /> },
          { path: 'redemptions', element: <RedemptionsListPage /> },
          { path: 'reports', element: <ReportsPage /> },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
