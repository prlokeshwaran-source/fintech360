import EntityPage from '../EntityPage';
export default function Accounts() {
  return <EntityPage title="Accounts"
    endpoint="/api/customer/accounts"
    description="View balances and manage the status of your bank accounts."
    createEndpoint="/api/customer/accounts"
    createBody={() => undefined}
    columns={['accountNumber', 'accountType', 'balance', 'currency', 'status']}
    rowActions={[{
    label: 'Close account',
    method: 'PATCH',
    path: row => `/api/customer/accounts/${row.accountId || row.id}/status`,
    body: () => ({
      status: 'CLOSED'
    }),
    success: 'Account closure requested.'
  }]} />;
}

