import EntityPage from '../EntityPage';
const fields = [{
  name: 'principal',
  label: 'Loan amount (INR)',
  type: 'number',
  min: '1'
}, {
  name: 'termMonths',
  label: 'Term in months',
  type: 'number',
  min: '1'
}, {
  name: 'purpose',
  label: 'Purpose'
}];
export default function Loans() {
  return (
    <EntityPage
      title="Loans"
      endpoint="/api/customer/loans"
      description="Apply for a loan and track the status of your applications."
      createEndpoint="/api/customer/loans"
      fields={fields}
      columns={['id', 'principal', 'termMonths', 'purpose', 'status', 'createdAt']}
    />
  );
}

