import { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../../services/customerService';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/pages/Profile.css';
export default function Profile() {
  const {
    token
  } = useAuth();
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    dateOfBirth: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => {
    let active = true;
    getProfile(token).then(value => {
      if (active) setProfile({
        name: value.name || '',
        email: value.email || '',
        dateOfBirth: value.dateOfBirth || ''
      });
    }).catch(e => setError(e.message)).finally(() => setLoading(false));
    return () => {
      active = false;
    };
  }, [token]);
  const submit = async event => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await updateProfile({
        name: profile.name,
        dateOfBirth: profile.dateOfBirth || null
      }, token);
      setNotice('Your profile was updated.');
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };
  return <main className="content profile-page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">PERSONAL DETAILS</span>
        <h1>Your profile</h1>
        <p>Keep your contact and identity details up to date.</p>
      </div>
    </div>
    <section className="panel profile-card">
      <div className="profile-card-heading">
        <div className="profile-avatar">
          {profile.name.slice(0, 1).toUpperCase() || 'U'}
        </div>
        <div>
          <h2>
            {profile.name || 'Account holder'}
          </h2>
          <p>
            {profile.email}
          </p>
        </div>
      </div>
      {loading ? <div className="profile-loading">Loading profile…</div> : <form className="profile-form"
        onSubmit={submit}>
        <label>
          Full name
          <input required
            value={profile.name}
            onChange={e => setProfile({
            ...profile,
            name: e.target.value
          })} />
        </label>
        <label>
          Email address
          <input type="email"
            value={profile.email}
            disabled />
        </label>
        <label>
          Date of birth
          <input type="date"
            value={profile.dateOfBirth}
            onChange={e => setProfile({
            ...profile,
            dateOfBirth: e.target.value
          })} />
        </label>
        {error && <div className="alert error">
          {error}
        </div>}
        {notice && <div className="alert success">
          {notice}
        </div>}
        <button className="button primary"
          disabled={saving}>
          {saving ? 'Saving…' : 'Save profile'}
        </button>
      </form>}
    </section>
  </main>;
}

