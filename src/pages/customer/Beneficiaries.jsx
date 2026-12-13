import EntityPage from '../EntityPage';
const fields = [{
  name: 'name',
  label: 'Beneficiary name'
}, {
  name: 'accountNumber',
  label: 'Account number'
}, {
  name: 'bankName',
  label: 'Bank name'
}];
export default function Beneficiaries() {
  return <EntityPage title="Beneficiaries"
    endpoint="/api/customer/beneficiaries"
    description="Save and manage the people you send money to."
    createEndpoint="/api/customer/beneficiaries"
    fields={fields}
    columns={['name', 'accountNumber', 'bankName']}
    rowActions={[{
    label: 'Remove',
    method: 'DELETE',
    path: row => `/api/customer/beneficiaries/${row.id}`,
    success: 'Beneficiary removed.'
  }]} />;
}

