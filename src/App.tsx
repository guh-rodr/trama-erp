import { CategoriesPage } from '@/pages/CategoriesPage';
import { ContactsPage } from '@/pages/ContactsPage';
import { SalesPage } from '@/pages/SalesPage';
import { StatsCustomersTab } from '@/pages/stats/StatsCustomersTab';
import { StatsOverviewTab } from '@/pages/stats/StatsOverviewTab';
import { StatsProductsStockTab } from '@/pages/stats/StatsProductsStockTab';
import { keepPreviousData, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { DialogProvider } from './contexts/dialog/DialogProvider';
import { AuthProvider } from './contexts/session/AuthProvider';
import { ProtectedRoute } from './pages/auth/components/ProtectedRoute';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { CashflowPage } from './pages/CashFlowPage';
import { HomePage } from './pages/home/Page';
import { ProductsPage } from './pages/ProductsPage';
import { ReceivablesPage } from './pages/ReceivablesPage';
import { StatsPage } from './pages/stats/Page';
import { StockMovementsPage } from './pages/StockMovements';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      placeholderData: keepPreviousData,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
    mutations: {
      onError: (error) => {
        const defaultMessage = 'Erro ao processar operação';

        if (axios.isAxiosError(error)) {
          const message = error.response?.data?.message || defaultMessage;
          toast.error(message);
        } else {
          toast.error(defaultMessage);
          console.error('[Erro Interno]', error);
        }
      },
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <DialogProvider>
            <Toaster toastOptions={{ style: { maxWidth: 400 } }} />

            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/auth/register" element={<RegisterPage />} />
              <Route path="/auth/login" element={<LoginPage />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/contacts"
                element={
                  <ProtectedRoute>
                    <ContactsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/categories"
                element={
                  <ProtectedRoute>
                    <CategoriesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/products"
                element={
                  <ProtectedRoute>
                    <ProductsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/sales"
                element={
                  <ProtectedRoute>
                    <SalesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/receivables"
                element={
                  <ProtectedRoute>
                    <ReceivablesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/stats"
                element={
                  <ProtectedRoute>
                    <StatsPage />
                  </ProtectedRoute>
                }
              >
                <Route index element={<StatsOverviewTab />} />
                <Route path="products-stock" element={<StatsProductsStockTab />} />
                <Route path="customers" element={<StatsCustomersTab />} />
              </Route>
              <Route
                path="/dashboard/cashflow"
                element={
                  <ProtectedRoute>
                    <CashflowPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/stock-movements"
                element={
                  <ProtectedRoute>
                    <StockMovementsPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </DialogProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
