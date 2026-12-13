import EntityPage from '../EntityPage';
const fields = [{
  name: 'transactionId',
  label: 'Transaction ID'
}, {
  name: 'category',
  label: 'Category'
}, {
  name: 'description',
  label: 'Describe the issue'
}];
export default function Disputes() {
  return (
    <EntityPage
      title="Disputes"
      endpoint="/api/customer/disputes"
      description="Raise a concern and follow its review status."
      createEndpoint="/api/customer/disputes"
      fields={fields}
      columns={['id', 'transactionId', 'category', 'description', 'status', 'createdAt']}
    />
  );
}

