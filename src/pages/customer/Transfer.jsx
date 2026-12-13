import { useEffect, useState } from 'react';
import { createTransfer, getAccounts } from '../../services/customerService';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/pages/Transfer.css';
export default function Transfer() {
  const {
    token
  } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({
    fromAccount: '',
    toAccount: '',
    amount: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    getAccounts(token).then(result => {
      const list = Array.isArray(result) ? result : [];
      setAccounts(list);
      if (list[0]) setForm(value => ({
        ...value,
        fromAccount: list[0].accountNumber
      }));
    }).catch(exception => setError(exception.message));
  }, [token]);
  const submit = async event => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSuccess('');
    try {
      await createTransfer({
        ...form,
        amount: Number(form.amount)
      }, token);
      setSuccess('Transfer submitted successfully.');
      setForm(value => ({
        ...value,
        toAccount: '',
        amount: ''
      }));
    } catch (exception) {
      setError(exception.message);
    } finally {
      setBusy(false);
    }
  };
  return <section className="content">
    <div className="page-heading">
      <div>
        <span className="eyebrow">CUSTOMER PORTAL</span>
        <h1>Send money</h1>
        <p>Transfer funds securely between accounts.</p>
      </div>
    </div>
    <form className="panel transfer-page-form"
      onSubmit={submit}>
      <label>
        From account
        <select required
          value={form.fromAccount}
          onChange={event => setForm({
          ...form,
          fromAccount: event.target.value
        })}>
          <option value="">Choose an account</option>
          {accounts.map(account => <option key={account.id || account.accountNumber}
            value={account.accountNumber}>
            {account.accountType || 'Account'}
            {' '}
            ···· 
            {' '}
            {String(account.accountNumber).slice(-4)}
          </option>)}
        </select>
      </label>
      <label>
        Recipient account number
        <input required
          value={form.toAccount}
          onChange={event => setForm({
          ...form,
          toAccount: event.target.value
        })} />
      </label>
      <label>
        Amount (INR)
        <input required
          type="number"
          min="1"
          value={form.amount}
          onChange={event => setForm({
          ...form,
          amount: event.target.value
        })} />
      </label>
      {error && <div className="alert error"
        role="alert">
        {error}
      </div>}
      {success && <div className="alert success"
        role="status">
        {success}
      </div>}
      <button className="button primary"
        disabled={busy}>
        {busy ? 'Submitting…' : 'Submit transfer'}
      </button>
    </form>
  </section>;
}

