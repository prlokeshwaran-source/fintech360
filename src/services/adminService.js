import { api } from './api';
export const getUsers = token => api.get('/api/admin/users', token);
export const createUser = (user, token) => api.post('/api/admin/users', user, token);
export const updateUser = (id, update, token) => api.patch(`/api/admin/users/${id}`, update, token);
export const getAccounts = token => api.get('/api/admin/accounts', token);
export const updateAccount = (id, update, token) => api.patch(`/api/admin/accounts/${id}`, update, token);
export const getTransactions = token => api.get('/api/admin/transactions', token);
export const getFraud = token => api.get('/api/admin/fraud', token);
export const getFraudAnalysis = token => api.get('/api/admin/fraud/analysis', token);
export const getReports = token => api.get('/api/admin/reports', token);
export const getAiReportSummary = token => api.get('/api/admin/reports/ai-summary', token);
export const getAuditEvents = token => api.get('/api/admin/audit', token);

