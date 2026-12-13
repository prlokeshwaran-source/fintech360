import { api } from './api';
export const getLoans = token => api.get('/api/employee/loans', token);
export const decideLoan = (id, decision, token) => api.patch(`/api/employee/loans/${id}/decision`, decision, token);
export const deposit = (accountNumber, amount, token) => api.post(`/api/employee/accounts/${accountNumber}/deposits`, {
  amount
}, token);
export const getDisputes = token => api.get('/api/employee/disputes', token);
export const decideDispute = (id, decision, token) => api.patch(`/api/employee/disputes/${id}/decision`, decision, token);
export const getInvestigations = token => api.get('/api/employee/transactions/investigations', token);
export const updateInvestigation = (id, update, token) => api.patch(`/api/employee/transactions/${id}/investigation`, update, token);

