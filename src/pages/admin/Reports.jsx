import { useEffect, useState } from 'react';
import { getAiReportSummary, getReports } from '../../services/adminService';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../../components/common/Loader';
import '../../styles/pages/AdminPages.css';
export default function Reports() {
  const {
    token
  } = useAuth();
  const [report, setReport] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    Promise.all([getReports(token), getAiReportSummary(token)]).then(([data, ai]) => {
      if (active) {
        setReport(data);
        setSummary(ai);
      }
    }).catch(e => setError(e.message)).finally(() => setLoading(false));
    return () => {
      active = false;
    };
  }, [token]);
  return <main className="content admin-page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">BANK OVERVIEW</span>
        <h1>Reports</h1>
        <p>Operational counts, balances, and an AI generated summary.</p>
      </div>
    </div>
    {error && <div className="alert error">
      {error}
    </div>}
    {loading ? <Loader label="Preparing reports…" /> : <>
      <section className="report-metrics">
        {Object.entries(report || {}).map(([key, value]) => <article className="panel report-metric"
          key={key}>
          <span>
            {key.replace(/([A-Z])/g, ' $1')}
          </span>
          <strong>
            {typeof value === 'number' ? value.toLocaleString('en-IN') : String(value)}
          </strong>
        </article>)}
      </section>
      <section className="panel report-summary">
        <span className="eyebrow">AI REPORT SUMMARY</span>
        <p>
          {typeof summary === 'string' ? summary : summary?.summary || JSON.stringify(summary || {}, null, 2)}
        </p>
      </section>
    </>}
  </main>;
}

