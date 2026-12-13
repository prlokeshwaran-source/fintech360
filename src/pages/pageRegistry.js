import CustomerAccounts from './customer/Accounts';
import CustomerTransfer from './customer/Transfer';
import CustomerPayments from './customer/Payments';
import CustomerTransactions from './customer/Transactions';
import CustomerLoans from './customer/Loans';
import Beneficiaries from './customer/Beneficiaries';
import CustomerKyc from './customer/KYC';
import CustomerDisputes from './customer/Disputes';
import Notifications from './customer/Notifications';
import Profile from './customer/Profile';
import Statement from './customer/Statement';
import EmployeeLoans from './employee/LoanManagement';
import EmployeeKyc from './employee/KYCManagement';
import EmployeeDisputes from './employee/Disputes';
import Investigations from './employee/Investigations';
import Deposits from './employee/Deposits';
import Users from './admin/Users';
import AdminAccounts from './admin/Accounts';
import AdminTransactions from './admin/Transactions';
import Fraud from './admin/Fraud';
import Reports from './admin/Reports';
import AuditLogs from './admin/AuditLogs';
import FaceAuthEvents from './admin/FaceAuthEvents';
const pageRegistry = {
  CUSTOMER: {
    Profile,
    Accounts: CustomerAccounts,
    Transfers: CustomerTransfer,
    Payments: CustomerPayments,
    Transactions: CustomerTransactions,
    Loans: CustomerLoans,
    Beneficiaries,
    Statement,
    KYC: CustomerKyc,
    Disputes: CustomerDisputes,
    Notifications
  },
  EMPLOYEE: {
    Loans: EmployeeLoans,
    KYC: EmployeeKyc,
    Deposits,
    Disputes: EmployeeDisputes,
    Investigations
  },
  ADMIN: {
    Users,
    Accounts: AdminAccounts,
    Transactions: AdminTransactions,
    Fraud,
    Reports,
    Audit: AuditLogs,
    'Face Auth Activity': FaceAuthEvents
  }
};
export default function resolvePage(role, page) {
  return pageRegistry[role]?.[page] || null;
}

