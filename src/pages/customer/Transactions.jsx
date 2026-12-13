import EntityPage from '../EntityPage';
export default function Transactions() {
  return (
    <EntityPage
      title="Transactions"
      endpoint="/api/customer/transactions"
      description="Review debits and credits across your accounts."
      columns={['id', 'type', 'description', 'amount', 'status', 'createdAt']}
    />
  );
}

