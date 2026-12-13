import EntityPage from '../EntityPage';
import '../../styles/pages/EmployeePages.css';
export default function Disputes() {
  return <EntityPage title="Disputes"
    pageClass="employee-page"
    endpoint="/api/employee/disputes"
    description="Review customer disputes and record the investigation outcome."
    columns={['id', 'transactionId', 'category', 'description', 'status']}
    rowActions={[{
    label: 'Under review',
    method: 'PATCH',
    path: row => `/api/employee/disputes/${row.id}/decision`,
    body: () => ({
      status: 'UNDER_REVIEW',
      resolution: null
    }),
    success: 'Dispute moved to review.'
  }, {
    label: 'Resolve',
    method: 'PATCH',
    path: row => `/api/employee/disputes/${row.id}/decision`,
    body: () => ({
      status: 'RESOLVED',
      resolution: 'Transaction reviewed and customer notified.'
    }),
    success: 'Dispute marked resolved.'
  }]} />;
}

