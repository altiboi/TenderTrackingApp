import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../components/Layout/ProtectedRoute';
import { Sidebar } from '../components/Layout/Sidebar';
import { Topbar } from '../components/Layout/Topbar';
import LoginPage from '../pages/Login/LoginPage';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import TenderListPage from '../pages/Tenders/TenderListPage';
import TenderDetailPage from '../pages/Tenders/TenderDetailPage';
import { useAuthStore } from '../store/authStore';

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ marginLeft: '250px', width: '100%' }}>
        <Topbar />
        <div style={{ marginTop: '60px' }}>{children}</div>
      </div>
    </div>
  );
}

export function AppRouter() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <DashboardPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/tenders"
          element={
            <ProtectedRoute>
              <AppLayout>
                <TenderListPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/tenders/:id"
          element={
            <ProtectedRoute>
              <AppLayout>
                <TenderDetailPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
