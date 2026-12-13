import EntityPage from '../EntityPage';
import '../../styles/pages/AdminPages.css';
export default function Accounts() {
  return <EntityPage title="All accounts"
    pageClass="admin-page"
    endpoint="/api/admin/accounts"
    description="Monitor balances and manage account restrictions."
    columns={['id', 'accountNumber', 'accountType', 'balance', 'status', 'userId']}
    rowActions={[{
    label: 'Freeze',
    method: 'PATCH',
    path: row => `/api/admin/accounts/${row.id}`,
    body: () => ({
      status: 'FROZEN'
    }),
    success: 'Account frozen.'
  }, {
    label: 'Activate',
    method: 'PATCH',
    path: row => `/api/admin/accounts/${row.id}`,
    body: () => ({
      status: 'ACTIVE'
    }),
    success: 'Account activated.'
  }]} />;
}

