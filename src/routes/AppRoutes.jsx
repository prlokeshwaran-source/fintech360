import CustomerRoutes from './CustomerRoutes';
import EmployeeRoutes from './EmployeeRoutes';
import AdminRoutes from './AdminRoutes';

// Route path registry kept independent of the view layer so a router can be
// introduced without coupling page components to API services.
const AppRoutes = Object.freeze({
  public: {
    login: '/login',
    register: '/register',
    faceAuth: '/face-auth',
    changePassword: '/change-password',
    terms: '/terms',
    privacy: '/privacy'
  },
  customer: CustomerRoutes,
  employee: EmployeeRoutes,
  admin: AdminRoutes
});
export default AppRoutes;

