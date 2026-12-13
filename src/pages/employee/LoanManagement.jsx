import EntityPage from '../EntityPage';
import '../../styles/pages/EmployeePages.css';
export default function LoanManagement() {
  return <EntityPage title="Loan applications"
    pageClass="employee-page"
    endpoint="/api/employee/loans"
    description="Review applications and set the loan decision and interest rate."
    columns={['id', 'customerName', 'principal', 'termMonths', 'purpose', 'status']}
    rowActions={[{
    label: 'Approve · 10.5%',
    method: 'PATCH',
    path: row => `/api/employee/loans/${row.id}/decision`,
    body: () => ({
      status: 'APPROVED',
      reason: 'Income verified',
      annualInterestRate: 10.5
    }),
    success: 'Loan approved.'
  }, {
    label: 'Reject',
    method: 'PATCH',
    path: row => `/api/employee/loans/${row.id}/decision`,
    body: () => ({
      status: 'REJECTED',
      reason: 'Application requires further eligibility review'
    }),
    success: 'Loan decision saved.'
  }]} />;
}

