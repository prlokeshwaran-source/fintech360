import EntityPage from '../EntityPage';
export default function Notifications() {
  return <EntityPage title="Notifications"
    endpoint="/api/customer/notifications"
    description="Keep up with account alerts and service updates."
    columns={['id', 'title', 'message', 'createdAt', 'read']}
    rowActions={[{
    label: 'Mark as read',
    method: 'PATCH',
    path: row => `/api/customer/notifications/${row.id}/read`,
    body: () => ({}),
    success: 'Notification marked as read.'
  }]} />;
}

