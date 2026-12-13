import { useState } from 'react';
import { changePassword } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
export default function ChangePassword() {
  const {
    token
  } = useAuth();
  const [form, setForm] = useState({
    currentPassword: '',
    newPassword: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const submit = async event => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await changePassword(form, token);
      setMessage('Password changed successfully.');
      setForm({
        currentPassword: '',
        newPassword: ''
      });
    } catch (exception) {
      setError(exception.message);
    }
  };
  return <section className="content">
    <div className="page-heading">
      <h1>Change password</h1>
    </div>
    <form className="panel transfer-card"
      onSubmit={submit}>
      <label>
        Current password
        <span className="password-field">
          <input required
            type={showCurrent ? 'text' : 'password'}
            value={form.currentPassword}
            onChange={e => setForm({ ...form, currentPassword: e.target.value })} />
          <button type="button" className="password-toggle" aria-label={showCurrent ? 'Hide password' : 'Show password'} onClick={() => setShowCurrent(!showCurrent)}>{showCurrent ? 'Hide' : 'Show'}</button>
        </span>
      </label>
      <label>
        New password
        <span className="password-field">
          <input required
            minLength="8"
            type={showNew ? 'text' : 'password'}
            value={form.newPassword}
            onChange={e => setForm({ ...form, newPassword: e.target.value })} />
          <button type="button" className="password-toggle" aria-label={showNew ? 'Hide password' : 'Show password'} onClick={() => setShowNew(!showNew)}>{showNew ? 'Hide' : 'Show'}</button>
        </span>
      </label>
      {error && <div className="alert error">
        {error}
      </div>}
      {message && <div className="alert success">
        {message}
      </div>}
      <button className="button primary">Update password</button>
    </form>
  </section>;
}

