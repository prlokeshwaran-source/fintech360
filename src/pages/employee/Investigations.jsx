import EntityPage from '../EntityPage';
import '../../styles/pages/EmployeePages.css';
export default function Investigations() {
  return <EntityPage title="Transaction investigations"
    pageClass="employee-page"
    endpoint="/api/employee/transactions/investigations"
    description="Review flagged or failed transactions and escalate when needed."
    columns={['id', 'accountNumber', 'type', 'amount', 'status', 'createdAt']}
    rowActions={[{
    label: 'Escalate',
    method: 'PATCH',
    path: row => `/api/employee/transactions/${row.id}/investigation`,
    body: () => ({
      status: 'ESCALATED',
      notes: 'Escalated for further review.'
    }),
    success: 'Transaction escalated.'
  }]} />;
}

