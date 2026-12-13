import { useEffect, useState } from 'react';
import { getPayments, verifyPayment } from '../../services/customerService';
import { useAuth } from '../../hooks/useAuth';
import formatCurrency from '../../utils/formatCurrency';
import formatDate from '../../utils/formatDate';
import Loader from '../../components/common/Loader';
import '../../styles/pages/PaymentDetails.css';
export default function PaymentDetails({
  orderId
}) {
  const {
    token
  } = useAuth();
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const load = async () => {
    try {
      const list = await getPayments(token);
      const found = (Array.isArray(list) ? list : []).find(item => String(item.orderId) === String(orderId));
      setPayment(found || null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, orderId]);
  const verify = async () => {
    setBusy(true);
    setError('');
    try {
      await verifyPayment(orderId, token);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return <main className="content payment-details-page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">PAYMENT</span>
        <h1>Payment details</h1>
        <p>Review checkout and payment status.</p>
      </div>
    </div>
    {error && <div className="alert error">
      {error}
    </div>}
    {loading ? <Loader label="Loading payment…" /> : payment ? <section className="panel payment-detail-card">
      <span className={`status-badge ${String(payment.status).toLowerCase()}`}>
        {payment.status}
      </span>
      <h2>
        {payment.payee || payment.paymentType || 'Payment'}
      </h2>
      <strong>
        {formatCurrency(payment.amount, payment.currency || 'INR')}
      </strong>
      <dl>
        <div>
          <dt>Order ID</dt>
          <dd>
            {payment.orderId}
          </dd>
        </div>
        <div>
          <dt>Reference</dt>
          <dd>
            {payment.reference || '—'}
          </dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>
            {formatDate(payment.createdAt)}
          </dd>
        </div>
      </dl>
      {payment.returnUrl && <a className="button primary"
        href={payment.returnUrl}
        target="_blank"
        rel="noreferrer">
        Continue checkout →
      </a>}
      <button className="button secondary"
        disabled={busy}
        onClick={verify}>
        {busy ? 'Checking…' : 'Refresh payment status'}
      </button>
    </section> : <div className="empty-state">Payment not found.</div>}
  </main>;
}

