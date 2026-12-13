import EntityPage from '../EntityPage';
import '../../styles/pages/AdminPages.css';
export default function Transactions() {
  return (
    <EntityPage
      title="Transactions"
      endpoint="/api/admin/transactions"
      description="Search transaction activity across the bank."
      columns={['id', 'accountNumber', 'type', 'amount', 'status', 'createdAt']}
    />
  );
}

