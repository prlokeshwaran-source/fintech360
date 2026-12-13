import formatCurrency from '../../utils/formatCurrency';
import formatDate from '../../utils/formatDate';
import '../../styles/components/TransactionCard.css';
export default function TransactionCard({
  transaction
}) {
  const credit = String(transaction?.type).toUpperCase() === 'CREDIT';
  return <article className="transaction-card">
    <div className="activity-symbol">
      {credit ? '↙' : '↗'}
    </div>
    <div className="transaction-card-copy">
      <strong>
        {transaction?.description || transaction?.type || 'Transaction'}
      </strong>
      <small>
        {formatDate(transaction?.createdAt)}
      </small>
    </div>
    <strong className={`transaction-card-amount ${credit ? 'positive' : ''}`}>
      {credit ? '+' : '−'}
      {formatCurrency(transaction?.amount)}
    </strong>
  </article>;
}

