import { useEffect, useState } from 'react';
import { getMyKyc, updateKycProfile, uploadKycDocument } from '../../services/kycService';
import { DOCUMENT_TYPES } from '../../utils/constants';
import { isAcceptedKycFile } from '../../utils/validation';
import { useAuth } from '../../hooks/useAuth';
import Table from '../../components/common/Table';
import Loader from '../../components/common/Loader';
import '../../styles/pages/KYC.css';
export default function KYC() {
  const {
    token,
    user
  } = useAuth();
  const [records, setRecords] = useState([]);
  const [profile, setProfile] = useState({
    name: user?.name || '',
    dateOfBirth: ''
  });
  const [documentType, setDocumentType] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const load = async () => {
    setLoading(true);
    try {
      const result = await getMyKyc(token);
      setRecords(Array.isArray(result) ? result : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);
  const saveProfile = async event => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await updateKycProfile(profile, token);
      setNotice('Identity profile details saved.');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  const upload = async event => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    if (!isAcceptedKycFile(file)) {
      setError('Choose a JPEG or PNG file up to 5 MB.');
      setBusy(false);
      return;
    }
    try {
      await uploadKycDocument(documentType, file, token);
      setNotice('Document uploaded for review.');
      setFile(null);
      setDocumentType('');
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return <main className="content kyc-page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">IDENTITY VERIFICATION</span>
        <h1>KYC documents</h1>
        <p>Submit identity details and documents for verification.</p>
      </div>
    </div>
    {error && <div className="alert error">
      {error}
    </div>}
    {notice && <div className="alert success">
      {notice}
    </div>}
    <div className="kyc-grid">
      <form className="panel kyc-card"
        onSubmit={saveProfile}>
        <h2>Personal details</h2>
        <p>These details should match your documents.</p>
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
          Date of birth
          <input required
            type="date"
            value={profile.dateOfBirth}
            onChange={e => setProfile({
            ...profile,
            dateOfBirth: e.target.value
          })} />
        </label>
        <button className="button primary"
          disabled={busy}>
          Save details
        </button>
      </form>
      <form className="panel kyc-card"
        onSubmit={upload}>
        <h2>Upload a document</h2>
        <p>JPEG or PNG format. Maximum file size is 5 MB.</p>
        <label>
          Document type
          <select required
            value={documentType}
            onChange={e => setDocumentType(e.target.value)}>
            <option value="">Choose a document</option>
            {DOCUMENT_TYPES.map(type => <option key={type}
              value={type}>
              {type.replaceAll('_', ' ')}
            </option>)}
          </select>
        </label>
        <label className="file-drop">
          Choose image
          <input required
            type="file"
            accept="image/jpeg,image/png"
            onChange={e => setFile(e.target.files[0] || null)} />
          <span>
            {file?.name || 'Select a JPEG or PNG from your device'}
          </span>
        </label>
        <button className="button primary"
          disabled={busy}>
          {busy ? 'Uploading…' : 'Upload for review'}
        </button>
      </form>
    </div>
    <section className="panel kyc-records">
      <div className="panel-heading">
        <div>
          <h2>Submitted documents</h2>
          <p>Current verification status</p>
        </div>
      </div>
      {loading ? <Loader label="Loading KYC records…" /> : <Table rows={records}
        columns={['id', 'documentType', 'status', 'reviewNote', 'createdAt']}
        empty="No documents have been submitted." />}
    </section>
  </main>;
}

