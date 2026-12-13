import { useEffect, useMemo } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import { logout as logoutSession } from './services/authService';
import AuthForm from './pages/auth/AuthForm';
import DashboardPage from './pages/DashboardPage';
import resolvePage from './pages/pageRegistry';
import DashboardLayout from './components/layout/DashboardLayout';
import Terms from './pages/legal/Terms';
import Privacy from './pages/legal/Privacy';
import AppRoutes from './routes/AppRoutes';

const navigationByRole = {
  CUSTOMER: [
    'Overview',
    'Profile',
    'Accounts',
    'Transfers',
    'Payments',
    'Transactions',
    'Statement',
    'Loans',
    'Beneficiaries',
    'KYC',
    'Disputes',
    'Notifications',
  ],
  EMPLOYEE: [
    'Overview',
    'Loans',
    'KYC',
    'Deposits',
    'Disputes',
    'Investigations',
  ],
  ADMIN: [
    'Overview',
    'Users',
    'Accounts',
    'Transactions',
    'Fraud',
    'Reports',
    'Audit',
    'Face Auth Activity',
  ],
};

function Portal() {
  const { session, user, token, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.replace(/\/+$/, '') || '/';

  const role = user?.role || 'CUSTOMER';
  const navigation = navigationByRole[role] || navigationByRole.CUSTOMER;
  const routeMap = useMemo(() => {
    const base = AppRoutes[role.toLowerCase()] || AppRoutes.customer;
    const labels = {
      Overview: base.dashboard,
      Profile: base.profile,
      Accounts: base.accounts,
      Transfers: base.transfer,
      Payments: base.payments,
      Transactions: base.transactions,
      Statement: base.statement,
      Beneficiaries: base.beneficiaries,
      Loans: base.loans,
      KYC: base.kyc,
      Disputes: base.disputes,
      Notifications: base.notifications,
      Deposits: base.deposits,
      Investigations: base.investigations,
      Users: base.users,
      Fraud: base.fraud,
      Reports: base.reports,
      Audit: base.audit,
      'Face Auth Activity': base.faceAuthEvents,
    };
    return labels;
  }, [role]);
  const activePage = Object.keys(routeMap).find(label => routeMap[label] === currentPath) || 'Overview';
  const Page = resolvePage(role, activePage);

  useEffect(() => {
    if (session && !['/terms', '/privacy'].includes(currentPath) && !Object.values(routeMap).includes(currentPath)) {
      navigate(routeMap.Overview, { replace: true });
    }
  }, [session, currentPath, navigate, routeMap]);

  if (currentPath === '/terms') return <Terms />;
  if (currentPath === '/privacy') return <Privacy />;

  const handleSignOut = async () => {
    try {
      if (session.refreshToken) {
        await logoutSession(session.refreshToken, token);
      }
    } catch (_) {
      // Clear the local session even when the network request fails.
    }
    signOut();
  };

  if (!session) {
    return <AuthForm />;
  }

  return (
    <DashboardLayout
      items={navigation}
      active={activePage}
      user={user}
      onNavigate={page => navigate(routeMap[page] || routeMap.Overview)}
      onLogout={handleSignOut}
    >
      <div key={location.pathname} className="route-transition">{activePage === 'Overview' ? (
        <DashboardPage role={role} />
      ) : Page ? (
        <Page />
      ) : (
        <section className="content">
          <div className="page-heading">
            <h1>
              {activePage}
            </h1>
            <p>This page is not available for your account.</p>
          </div>
        </section>
      )}</div>
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="*" element={<Portal />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

