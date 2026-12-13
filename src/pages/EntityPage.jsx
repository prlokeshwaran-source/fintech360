import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/common/Loader';
import '../styles/pages/EntityPage.css';
export default function EntityPage({
  title,
  description,
  endpoint,
  fields = [],
  createEndpoint,
  createMethod = 'POST',
  createBody,
  rowActions = [],
  columns,
  emptyText,
  pageClass = ''
}) {
  const {
    token
  } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  const [form, setForm] = useState({});
  const [modal, setModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await api.get(endpoint, token);
      setRows(Array.isArray(result) ? result : result ? [result] : []);
    } catch (exception) {
      setError(exception.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint, token]);
  useEffect(() => {
    load();
  }, [load]);
  const filteredRows = useMemo(() => {
    const text = query.trim().toLowerCase();
    return text ? rows.filter(row => Object.values(row).some(value => String(value ?? '').toLowerCase().includes(text))) : rows;
  }, [rows, query]);
  const submit = async event => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = createBody ? createBody(form) : Object.fromEntries(fields.map(field => [field.name, field.type === 'number' ? Number(form[field.name]) : form[field.name]]));
      await api[createMethod.toLowerCase()](createEndpoint, payload, token);
      setModal(false);
      setForm({});
      setNotice(`${title} request submitted.`);
      await load();
    } catch (exception) {
      setError(exception.message);
    } finally {
      setSaving(false);
    }
  };
  const runAction = async (action, row) => {
    setError('');
    setNotice('');
    try {
      if (action.run) {
        await action.run(row, token);
        setNotice(action.success || `${action.label} completed.`);
        return;
      }
      const path = action.path(row);
      if (action.method.toUpperCase() === 'DELETE') await api.delete(path, token);else await api[action.method.toLowerCase()](path, action.body ? action.body(row) : undefined, token);
      setNotice(action.success || `${action.label} completed.`);
      await load();
    } catch (exception) {
      setError(exception.message);
    }
  };
  const displayColumns = columns || (filteredRows[0] ? Object.keys(filteredRows[0]).filter(key => !['userId', 'customerId'].includes(key)).slice(0, 6) : []);
  return <main className={`content entity-page ${pageClass}`.trim()}>
    <header className="page-heading">
      <div>
        <span className="eyebrow">FINBANK360</span>
        <h1>
          {title}
        </h1>
        <p>
          {description || `Review and manage your ${title.toLowerCase()}.`}
        </p>
      </div>
      {createEndpoint && <button className="button primary"
        onClick={() => {
        setForm({});
        setModal(true);
      }}>
        ＋
        {fields.length ? `New ${title.replace(/s$/, '')}` : `Open ${title.replace(/s$/, '')}`}
      </button>}
    </header>
    {error && <div className="alert error entity-alert"
      role="alert">
      {error}
      <button onClick={load}>Retry</button>
    </div>}
    {notice && <div className="alert success entity-alert"
      role="status">
      ✓
      {notice}
      <button onClick={() => setNotice('')}>×</button>
    </div>}
    <section className="panel entity-panel">
      <div className="entity-toolbar">
        <div>
          <strong>
            {rows.length}
            {' '}
            records
          </strong>
          <span> updated from your account</span>
        </div>
        <input aria-label={`Search ${title}`}
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder={`Search ${title.toLowerCase()}…`} />
      </div>
      {loading ? <Loader label={`Loading ${title.toLowerCase()}…`} /> : filteredRows.length ? <div className="entity-table-wrap">
        <table>
          <thead>
            <tr>
              {displayColumns.map(column => <th key={column}>
                {column.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase())}
              </th>)}
              {rowActions.length > 0 && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row, index) => <tr key={row.id || row.orderId || index}>
              {displayColumns.map(column => <td key={column}>
                {row[column] === null || row[column] === undefined ? '—' : typeof row[column] === 'object' ? JSON.stringify(row[column]) : String(row[column])}
              </td>)}
              {rowActions.length > 0 && <td>
                <div className="entity-row-actions">
                  {rowActions.filter(action => !action.show || action.show(row)).map(action => <button key={action.label}
                    onClick={() => runAction(action, row)}>
                    {action.label}
                  </button>)}
                </div>
              </td>}
            </tr>)}
          </tbody>
        </table>
      </div> : <div className="entity-empty">
        <span>⌕</span>
        <h3>
          {query ? 'No matching records' : 'Nothing here yet'}
        </h3>
        <p>
          {emptyText || (query ? 'Try changing your search.' : 'New activity will appear here when it is available.')}
        </p>
      </div>}
    </section>
    {modal && <div className="modal-backdrop"
      onMouseDown={event => event.target === event.currentTarget && setModal(false)}>
      <section className="modal entity-modal"
        role="dialog"
        aria-modal="true">
        <button className="modal-close"
          onClick={() => setModal(false)}
          aria-label="Close">
          ×
        </button>
        <span className="eyebrow">NEW REQUEST</span>
        <h2>
          {fields.length ? `Create ${title.replace(/s$/, '')}` : `Open ${title.replace(/s$/, '')}`}
        </h2>
        <p className="muted">Enter the details to continue.</p>
        <form onSubmit={submit}>
          {fields.map(field => <label key={field.name}>
            {field.label}
            {field.type === 'select' ? <select required={field.required !== false}
              value={form[field.name] || ''}
              onChange={event => setForm({
              ...form,
              [field.name]: event.target.value
            })}>
              <option value="">
                Select
                {field.label.toLowerCase()}
              </option>
              {field.options.map(option => <option key={option}
                value={option}>
                {option}
              </option>)}
            </select> : <span className={field.type === 'password' ? 'password-field' : undefined}><input required={field.required !== false}
              type={field.type === 'password' && showPassword ? 'text' : field.type || 'text'}
              min={field.min}
              value={form[field.name] || ''}
              onChange={event => setForm({
              ...form,
              [field.name]: event.target.value
              })}
              placeholder={field.placeholder || ''} />{field.type === 'password' && <button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button>}</span>}
          </label>)}
          <button className="button primary full"
            disabled={saving}>
            {saving ? 'Submitting…' : 'Submit request'} 
            {' '}
            <span>→</span>
          </button>
        </form>
      </section>
    </div>}
  </main>;
}

