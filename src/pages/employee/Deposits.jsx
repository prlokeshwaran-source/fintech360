import { useState } from 'react';
import { deposit } from '../../services/employeeService';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/pages/EmployeePages.css';
export default function Deposits() {
  const {
    token
  } = useAuth();
  const [form, setForm] = useState({
    accountNumber: '',
    amount: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const submit = async event => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await deposit(form.accountNumber, Number(form.amount), token);
      setMessage('Deposit recorded successfully.');
      setForm({
        accountNumber: '',
        amount: ''
      });
    } catch (exception) {
      setError(exception.message);
    }
  };
  return <section className="content">
    <div className="page-heading">
      <h1>Record a deposit</h1>
    </div>
    <form className="panel transfer-card"
      onSubmit={submit}>
      <label>
        Account number
        <input required
          value={form.accountNumber}
          onChange={e => setForm({
          ...form,
          accountNumber: e.target.value
        })} />
      </label>
      <label>
        Amount (INR)
        <input required
          min="1"
          type="number"
          value={form.amount}
          onChange={e => setForm({
          ...form,
          amount: e.target.value
        })} />
      </label>
      {error && <div className="alert error">
        {error}
      </div>}
      {message && <div className="alert success">
        {message}
      </div>}
      <button className="button primary">Record deposit</button>
    </form>
  </section>;
}

