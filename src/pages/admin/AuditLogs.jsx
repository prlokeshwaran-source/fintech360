import EntityPage from '../EntityPage';
import '../../styles/pages/AdminPages.css';
export default function AuditLogs() {
  return (
    <EntityPage
      title="Audit logs"
      endpoint="/api/admin/audit"
      description="Track administrative and security events."
      columns={['id', 'actor', 'action', 'resource', 'createdAt']}
    />
  );
}

