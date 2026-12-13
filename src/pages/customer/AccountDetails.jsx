import { useEffect, useState } from 'react';
import { getAccounts } from '../../services/customerService';
import { useAuth } from '../../hooks/useAuth';
import formatCurrency from '../../utils/formatCurrency';
import formatDate from '../../utils/formatDate';
import Loader from '../../components/common/Loader';
import '../../styles/pages/AccountDetails.css';
export default function AccountDetails({
  accountId
}) {
  const {
    token
  } = useAuth();
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    getAccounts(token).then(list => {
      const match = (Array.isArray(list) ? list : []).find(item => String(item.id || item.accountNumber) === String(accountId));
      if (active) setAccount(match || null);
    }).catch(e => setError(e.message)).finally(() => setLoading(false));
    return () => {
      active = false;
    };
  }, [token, accountId]);
  return <main className="content account-details-page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">ACCOUNT DETAILS</span>
        <h1>Account</h1>
        <p>Review account information and current balance.</p>
      </div>
    </div>
    {error && <div className="alert error">
      {error}
    </div>}
    {loading ? <Loader label="Loading account…" /> : account ? <section className="panel account-detail-card">
      <div className="account-detail-title">
        <span className="account-symbol">▤</span>
        <div>
          <h2>
            {account.accountType || 'Bank account'}
          </h2>
          <p>
            Account ending in
            {String(account.accountNumber || '').slice(-4)}
          </p>
        </div>
        <span className={`status-badge ${String(account.status).toLowerCase()}`}>
          {account.status || 'ACTIVE'}
        </span>
      </div>
      <strong className="account-detail-balance">
        {formatCurrency(account.balance)}
      </strong>
      <dl>
        <div>
          <dt>Account number</dt>
          <dd>
            {account.accountNumber || '—'}
          </dd>
        </div>
        <div>
          <dt>Currency</dt>
          <dd>
            {account.currency || 'INR'}
          </dd>
        </div>
        <div>
          <dt>Opened</dt>
          <dd>
            {formatDate(account.createdAt)}
          </dd>
        </div>
      </dl>
    </section> : <div className="empty-state">Account not found.</div>}
  </main>;
}

