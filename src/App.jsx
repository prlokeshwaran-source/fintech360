import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import { logout as logoutSession } from './services/authService';
import AuthForm from './pages/auth/AuthForm';
import DashboardPage from './pages/DashboardPage';
import resolvePage from './pages/pageRegistry';
import DashboardLayout from './components/layout/DashboardLayout';
import Terms from './pages/legal/Terms';
import Privacy from './pages/legal/Privacy';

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
  ],
};

function Portal() {
  const { session, user, token, signOut } = useAuth();
  const [activePage, setActivePage] = useState('Overview');
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  if (currentPath === '/terms') {
    return <Terms />;
  }

  if (currentPath === '/privacy') {
    return <Privacy />;
  }

  if (!session) {
    return <AuthForm />;
  }

  const role = user?.role || 'CUSTOMER';
  const navigation = navigationByRole[role] || navigationByRole.CUSTOMER;
  const Page = resolvePage(role, activePage);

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

  return (
    <DashboardLayout
      items={navigation}
      active={activePage}
      user={user}
      onNavigate={setActivePage}
      onLogout={handleSignOut}
    >
      {activePage === 'Overview' ? (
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
      )}
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Portal />
    </AuthProvider>
  );
}

