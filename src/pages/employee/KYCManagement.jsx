import EntityPage from '../EntityPage';
import { downloadKycDocument } from '../../services/kycService';
import '../../styles/pages/EmployeePages.css';
async function openDocument(row, token) {
  const response = await downloadKycDocument(row.id, token);
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
export default function KYCManagement() {
  return <EntityPage title="KYC review queue"
    pageClass="employee-page"
    endpoint="/api/employee/kyc"
    description="Review customer identity documents and record a decision."
    columns={['id', 'userId', 'documentType', 'status', 'createdAt']}
    rowActions={[{
    label: 'View document',
    run: openDocument,
    success: 'Document opened in a new tab.'
  }, {
    label: 'Verify',
    method: 'PATCH',
    path: row => `/api/employee/kyc/${row.id}/decision`,
    body: () => ({
      status: 'VERIFIED',
      rejectionReason: null,
      reviewNote: 'Document checked'
    }),
    success: 'Document verified.'
  }, {
    label: 'Reject',
    method: 'PATCH',
    path: row => `/api/employee/kyc/${row.id}/decision`,
    body: () => ({
      status: 'REJECTED',
      rejectionReason: 'Document needs correction',
      reviewNote: 'Please upload a clear document.'
    }),
    success: 'Document decision saved.'
  }]} />;
}

