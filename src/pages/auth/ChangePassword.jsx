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
        <input required
          type="password"
          value={form.currentPassword}
          onChange={e => setForm({
          ...form,
          currentPassword: e.target.value
        })} />
      </label>
      <label>
        New password
        <input required
          minLength="8"
          type="password"
          value={form.newPassword}
          onChange={e => setForm({
          ...form,
          newPassword: e.target.value
        })} />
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

