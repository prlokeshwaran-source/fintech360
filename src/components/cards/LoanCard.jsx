import formatCurrency from '../../utils/formatCurrency';
import '../../styles/components/LoanCard.css';
export default function LoanCard({
  loan
}) {
  return <article className="loan-card">
    <div className="account-symbol">▱</div>
    <div className="loan-card-main">
      <strong>
        {loan?.purpose || 'Loan application'}
      </strong>
      <small>
        {loan?.termMonths || '—'}
        {' '}
        months
      </small>
    </div>
    <strong className="account-balance">
      {formatCurrency(loan?.principal)}
    </strong>
    <span className={`status-badge ${String(loan?.status || '').toLowerCase()}`}>
      {loan?.status || 'Pending'}
    </span>
  </article>;
}

