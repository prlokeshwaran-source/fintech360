export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';
export const USER_ROLES = Object.freeze({
  CUSTOMER: 'CUSTOMER',
  EMPLOYEE: 'EMPLOYEE',
  ADMIN: 'ADMIN'
});
export const DOCUMENT_TYPES = Object.freeze(['PASSPORT', 'NATIONAL_ID', 'DRIVERS_LICENSE', 'RESIDENCE_PERMIT']);
export const SESSION_STORAGE_KEY = 'finbank-session';

