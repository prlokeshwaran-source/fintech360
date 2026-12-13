import EntityPage from '../EntityPage';
const fields = [{
  name: 'paymentType',
  label: 'Payment type',
  type: 'select',
  options: ['BILL', 'TRANSFER', 'OTHER']
}, {
  name: 'payee',
  label: 'Payee'
}, {
  name: 'reference',
  label: 'Reference'
}, {
  name: 'amount',
  label: 'Amount (INR)',
  type: 'number',
  min: '1'
}, {
  name: 'customerPhone',
  label: 'Phone number',
  type: 'tel'
}];
export default function Payments() {
  return <EntityPage title="Payments"
    endpoint="/api/customer/payments"
    description="Pay bills and review your payment history."
    createEndpoint="/api/customer/payments"
    fields={fields}
    columns={['payee', 'reference', 'amount', 'currency', 'status', 'orderId']}
    rowActions={[{
    label: 'Verify payment',
    method: 'POST',
    path: () => '/api/customer/payments/verify',
    body: row => ({
      orderId: row.orderId
    }),
    success: 'Payment status refreshed.'
  }]} />;
}

