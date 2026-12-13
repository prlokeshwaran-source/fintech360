import formatCurrency from '../../utils/formatCurrency';
import '../../styles/components/BalanceCard.css';
export default function BalanceCard({
  balance = 0,
  label = 'Total balance'
}) {
  return <article className="stat-card balance-card">
    <div className="stat-top">
      <span>
        {label}
      </span>
      <span className="stat-icon">₹</span>
    </div>
    <strong>
      {formatCurrency(balance)}
    </strong>
  </article>;
}

