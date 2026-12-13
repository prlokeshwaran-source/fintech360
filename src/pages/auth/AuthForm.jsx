import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { completeFaceSignIn, createFaceChallenge, login } from '../../services/authService';
import '../../styles/pages/AuthPages.css';
export default function AuthForm({
  initialMode = 'login',
  initialFace = false
}) {
  const {
    signIn
  } = useAuth();
  const mode = initialMode;
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [face, setFace] = useState(initialFace);
  const [sessionId, setSessionId] = useState('');
  const [notice, setNotice] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const submit = async event => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (face && !sessionId) {
        const challenge = await createFaceChallenge(values.email);
        setSessionId(challenge.sessionId);
        setNotice('Face challenge ready. Complete your face check, then continue.');
      } else {
        const result = face ? await completeFaceSignIn({
          email: values.email,
          sessionId
        }) : await login({
          email: values.email,
          password: values.password
        });
        signIn(result);
      }
    } catch (e) {
      if (face && e.status === 401 && !sessionId) {
        setError('Face sign-in is unavailable for this account. Ask your bank administrator to enable it after your KYC documents are verified.');
      } else if (face && e.status === 401) {
        setError('Face verification was rejected. Start a new challenge and complete the live face check, then try again.');
      } else if (face && e.status === 409) {
        setError('The live face check is not finished yet. Complete it, then try again. If no camera check opened, face sign-in is not fully configured for this app.');
      } else {
        setError(e.message);
      }
    } finally {
      setBusy(false);
    }
  };
  return <main className="auth-shell">
    <div className="auth-art">
      <div className="brand">
        <span className="brand-mark">F</span>
        {' '}
        finbank
        <span>360</span>
      </div>
      <div className="art-copy">
        <span className="eyebrow">BANKING, IN BALANCE</span>
        <h1>
          Your money.
          <br />
          Moving forward.
        </h1>
        <p>A clearer view of your finances, built around you.</p>
        <div className="art-card">
          <span>ACCOUNT BALANCE</span>
          <strong>INR 2,48,650.00</strong>
          <div className="sparkline" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        </div>
      </div>
      <div className="art-footer">Secure digital banking | Protected access</div>
    </div>
    <section className="auth-panel">
      <div className="auth-mobile-brand brand">
        <span className="brand-mark">F</span>
        {' '}
        finbank
        <span>360</span>
      </div>
      <div className="auth-box">
        <span className="eyebrow">
          WELCOME {mode === 'login' ? 'BACK' : 'ABOARD'}
        </span>
        <h2>
          {face ? 'Face sign in' : mode === 'login' ? 'Sign in to your account' : 'Create your account'}
        </h2>
        <p className="muted">
          {face ? 'Enter your email to start secure face authentication.' : 'Enter your details to continue to finbank360.'}
        </p>
        <form onSubmit={submit}>
          <label>
            Email address
            <input type="email"
              required
              value={values.email}
              onChange={e => setValues({
              ...values,
              email: e.target.value
            })}
              placeholder="you@example.com" />
          </label>
          {!face && <label>
            Password
            <span className="password-field">
              <input type={showPassword ? 'text' : 'password'}
                required
                minLength="8"
                value={values.password}
                onChange={e => setValues({ ...values, password: e.target.value })}
                placeholder="For employee or administrator accounts" />
              <button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button>
            </span>
          </label>}
          {error && <div className="alert error">
            {error}
          </div>}
          {notice && <div className="alert success">
            {notice}
          </div>}
          <button className="button primary full"
            disabled={busy}>
            {busy ? 'Please wait...' : face && !sessionId ? 'Start face challenge' : face ? 'Complete sign in' : 'Sign in'}
            {' '}
            <span className="button-arrow" aria-hidden="true" />
          </button>
        </form>
        <button className="text-button face-toggle"
          onClick={() => {
          setFace(!face);
          setSessionId('');
          setNotice('');
          setError('');
        }}>
          <span className="face-icon" aria-hidden="true" />
          {face ? 'Use employee or admin password' : 'Customer? Sign in with face'}
        </button>
        <p className="auth-switch">Customer accounts are created by your bank administrator. Customer access uses face sign-in only.</p>
      </div>
      <div className="auth-legal">
        By continuing, you agree to our
        <a href="/terms">Terms</a>
        {' '}
        and
        <a href="/privacy">Privacy Policy</a>
        .
      </div>
    </section>
  </main>;
}

