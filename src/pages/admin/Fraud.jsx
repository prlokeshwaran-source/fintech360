import { useEffect, useState } from 'react';
import { getFraud, getFraudAnalysis } from '../../services/adminService';
import { useAuth } from '../../hooks/useAuth';
import Table from '../../components/common/Table';
import Loader from '../../components/common/Loader';
import '../../styles/pages/AdminPages.css';
export default function Fraud() {
  const {
    token
  } = useAuth();
  const [rows, setRows] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    Promise.all([getFraud(token), getFraudAnalysis(token)]).then(([items, summary]) => {
      if (active) {
        setRows(Array.isArray(items) ? items : []);
        setAnalysis(summary);
      }
    }).catch(e => setError(e.message)).finally(() => setLoading(false));
    return () => {
      active = false;
    };
  }, [token]);
  return <main className="content admin-page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">RISK & COMPLIANCE</span>
        <h1>Fraud monitoring</h1>
        <p>Review suspicious activity and the current fraud analysis.</p>
      </div>
    </div>
    {error && <div className="alert error">
      {error}
    </div>}
    <section className="panel fraud-summary">
      <div>
        <span className="eyebrow">ANALYSIS SUMMARY</span>
        {loading ? <Loader label="Loading analysis…" /> : <pre>
          {JSON.stringify(analysis || {}, null, 2)}
        </pre>}
      </div>
    </section>
    <section className="panel admin-table-panel">
      <div className="panel-heading">
        <div>
          <h2>Flagged transactions</h2>
          <p>Transactions requiring attention</p>
        </div>
      </div>
      {loading ? <Loader /> : <Table rows={rows}
        columns={['id', 'accountNumber', 'type', 'amount', 'status', 'createdAt']}
        empty="No suspicious transactions were found." />}
    </section>
  </main>;
}

