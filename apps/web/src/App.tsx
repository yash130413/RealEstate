import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { SettingsPage } from './pages/SettingsPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './app/ProtectedRoute';
import { BuilderDashboard } from './features/builder/BuilderDashboard';
import { BrokerDashboard } from './features/broker/BrokerDashboard';
import { InvestorDashboard } from './features/investor/InvestorDashboard';
import { useAppStore, useAuthStore } from './store';

const DashboardHome = () => {
  const user = useAuthStore((state) => state.user);
  return <Navigate to={`/dashboard/${user?.role || 'broker'}`} replace />;
};

function App() {
  const { theme } = useAppStore();
  const { hydrateSession } = useAuthStore();

  useEffect(() => {
    hydrateSession();
  }, [hydrateSession]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="builder" element={<BuilderDashboard view="overview" />} />
          <Route path="builder/properties" element={<BuilderDashboard view="properties" />} />
          <Route path="builder/leads" element={<BuilderDashboard view="leads" />} />
          <Route path="builder/analytics" element={<BuilderDashboard view="analytics" />} />

          <Route path="broker" element={<BrokerDashboard view="discover" />} />
          <Route path="broker/saved" element={<BrokerDashboard view="saved" />} />
          <Route path="broker/messages" element={<BrokerDashboard view="messages" />} />

          <Route path="investor" element={<InvestorDashboard view="analytics" />} />
          <Route path="investor/properties" element={<InvestorDashboard view="properties" />} />
          <Route path="investor/reports" element={<InvestorDashboard view="reports" />} />

          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
