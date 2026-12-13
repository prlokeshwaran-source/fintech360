import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import BalanceCard from '../components/cards/BalanceCard';
import TransactionCard from '../components/cards/TransactionCard';
import Table from '../components/common/Table';
import Loader from '../components/common/Loader';
import '../styles/pages/DashboardPage.css';
const endpoints = {
  CUSTOMER: ['/api/customer/accounts', '/api/customer/transactions'],
  EMPLOYEE: ['/api/employee/loans', '/api/employee/disputes'],
  ADMIN: ['/api/admin/reports', '/api/admin/fraud']
};
export default function DashboardPage({
  role
}) {
  const {
    token,
    user
  } = useAuth();
  const [primary, setPrimary] = useState([]);
  const [secondary, setSecondary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    const [first, second] = endpoints[role] || endpoints.CUSTOMER;
    Promise.all([api.get(first, token), api.get(second, token)]).then(([left, right]) => {
      if (active) {
        setPrimary(Array.isArray(left) ? left : left ? [left] : []);
        setSecondary(Array.isArray(right) ? right : right ? [right] : []);
      }
    }).catch(exception => {
      if (active) setError(exception.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [role, token]);
  if (loading) return <section className="content dashboard-page">
    <Loader label="Loading your dashboard…" />
  </section>;
  const balance = primary.reduce((sum, account) => sum + Number(account.balance || 0), 0);
  return <section className="content dashboard-page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">FINANCIAL SNAPSHOT</span>
        <h1>
          Welcome,
          {user?.name?.split(' ')[0] || 'back'}
        </h1>
        <p>
          Your
          {role.toLowerCase()}
          {' '}
          overview.
        </p>
      </div>
    </div>
    {error && <div className="alert error">
      {error}
    </div>}
    <div className="stats-grid">
      <BalanceCard balance={balance}
        label={role === 'CUSTOMER' ? 'Total balance' : 'Open records'} />
      <div className="stat-card">
        <div className="stat-top">
          <span>
            {role === 'CUSTOMER' ? 'Accounts' : 'Primary records'}
          </span>
        </div>
        <strong>
          {primary.length}
        </strong>
      </div>
      <div className="stat-card">
        <div className="stat-top">
          <span>
            {role === 'CUSTOMER' ? 'Transactions' : 'Items to review'}
          </span>
        </div>
        <strong>
          {secondary.length}
        </strong>
      </div>
    </div>
    {role === 'CUSTOMER' ? <section className="panel activity-panel">
      <div className="panel-heading">
        <h2>Recent transactions</h2>
      </div>
      {secondary.slice(0, 6).map((transaction, index) => <TransactionCard key={transaction.id || index}
        transaction={transaction} />)}
    </section> : <section className="panel data-panel">
      <Table rows={primary}
        empty="No records to show." />
    </section>}
  </section>;
}

