import { api, request } from './api';
const root = '/api/customer';
export const getProfile = token => api.get(`${root}/profile`, token);
export const updateProfile = (profile, token) => api.put(`${root}/profile`, profile, token);
export const getAccounts = token => api.get(`${root}/accounts`, token);
export const openAccount = token => api.post(`${root}/accounts`, undefined, token);
export const updateAccountStatus = (id, status, token) => api.patch(`${root}/accounts/${id}/status`, {
  status
}, token);
export const createTransfer = (transfer, token) => api.post(`${root}/transfers`, transfer, token);
export const createPayment = (payment, token) => api.post(`${root}/payments`, payment, token);
export const verifyPayment = (orderId, token) => api.post(`${root}/payments/verify`, {
  orderId
}, token);
export const getPayments = token => api.get(`${root}/payments`, token);
export const getTransactions = token => api.get(`${root}/transactions`, token);
export const downloadStatement = token => request(`${root}/transactions/statement`, {
  token,
  raw: true
});
export const createLoan = (application, token) => api.post(`${root}/loans`, application, token);
export const getLoans = token => api.get(`${root}/loans`, token);
export const getBeneficiaries = token => api.get(`${root}/beneficiaries`, token);
export const addBeneficiary = (beneficiary, token) => api.post(`${root}/beneficiaries`, beneficiary, token);
export const deleteBeneficiary = (id, token) => api.delete(`${root}/beneficiaries/${id}`, token);
export const getDisputes = token => api.get(`${root}/disputes`, token);
export const createDispute = (dispute, token) => api.post(`${root}/disputes`, dispute, token);
export const getNotifications = token => api.get(`${root}/notifications`, token);
export const markNotificationRead = (id, token) => api.patch(`${root}/notifications/${id}/read`, {}, token);

