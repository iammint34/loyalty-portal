import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { ConfigProvider } from 'antd';
import { router } from './routes';
import './styles/global.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#F57C00',
            colorError: '#D32F2F',
            colorWarning: '#FDD835',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
            borderRadius: 8,
            borderRadiusLG: 12,
            colorBgLayout: '#FFF8F0',
          },
          components: {
            Button: {
              controlHeight: 40,
              fontWeight: 600,
            },
            Card: {
              borderRadiusLG: 12,
              boxShadowTertiary: '0 1px 4px rgba(0, 0, 0, 0.06)',
            },
            Table: {
              headerBg: '#FFF2E8',
              headerColor: '#3E2723',
              rowHoverBg: '#FFF8F0',
            },
            Input: {
              controlHeight: 40,
              borderRadius: 8,
            },
            Select: {
              controlHeight: 40,
              borderRadius: 8,
            },
            DatePicker: {
              controlHeight: 40,
              borderRadius: 8,
            },
            Modal: {
              borderRadiusLG: 12,
            },
          },
        }}
      >
        <RouterProvider router={router} />
      </ConfigProvider>
    </QueryClientProvider>
  </StrictMode>,
);
