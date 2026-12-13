import { useState } from 'react';
import { downloadStatement } from '../../services/customerService';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/pages/Statement.css';
export default function Statement() {
  const {
    token
  } = useAuth();
  const [error, setError] = useState('');
  const download = async () => {
    try {
      const response = await downloadStatement(token);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'transactions.csv';
      link.click();
      URL.revokeObjectURL(url);
    } catch (exception) {
      setError(exception.message);
    }
  };
  return <main className="content statement-page">
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">ACCOUNT ACTIVITY</span>
          <h1>Account statement</h1>
          <p>Download your transaction statement as a CSV file.</p>
        </div>
      </div>
      {error && <div className="alert error statement-error">
        {error}
      </div>}
    </div>
    <button className="button primary"
      onClick={download}>
      Download CSV
      <span>↓</span>
    </button>
  </main>;
}

