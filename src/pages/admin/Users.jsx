import EntityPage from '../EntityPage';
import '../../styles/pages/AdminPages.css';
const fields = [{
  name: 'name',
  label: 'Full name'
}, {
  name: 'email',
  label: 'Email address',
  type: 'email'
}, {
  name: 'password',
  label: 'Temporary password',
  type: 'password'
}, {
  name: 'role',
  label: 'Role',
  type: 'select',
  options: ['CUSTOMER', 'EMPLOYEE', 'ADMIN']
}];
const wrapUser = form => ({
  user: {
    name: form.name,
    email: form.email,
    password: form.password
  },
  role: form.role
});
export default function Users() {
  return <EntityPage title="Users"
    pageClass="admin-page"
    endpoint="/api/admin/users"
    description="Create accounts and manage access for customers and staff."
    createEndpoint="/api/admin/users"
    fields={fields}
    createBody={wrapUser}
    columns={['id', 'name', 'email', 'role', 'enabled', 'faceAuthEnabled', 'createdAt']}
    rowActions={[{
    label: 'Disable',
    method: 'PATCH',
    path: row => `/api/admin/users/${row.id}`,
    body: () => ({
      enabled: false
    }),
    success: 'User access updated.'
  }, {
    label: 'Enable',
    method: 'PATCH',
    path: row => `/api/admin/users/${row.id}`,
    body: () => ({
      enabled: true
    }),
    success: 'User access updated.'
  }, {
    label: 'Enable face sign-in',
    method: 'PATCH',
    path: row => `/api/admin/users/${row.id}`,
    body: () => ({ faceAuthEnabled: true }),
    show: row => row.role === 'CUSTOMER' && !row.faceAuthEnabled,
    success: 'Face sign-in enabled. The customer can now use face sign-in.'
  }, {
    label: 'Disable face sign-in',
    method: 'PATCH',
    path: row => `/api/admin/users/${row.id}`,
    body: () => ({ faceAuthEnabled: false }),
    show: row => row.role === 'CUSTOMER' && row.faceAuthEnabled,
    success: 'Face sign-in disabled for this customer.'
  }]} />;
}

