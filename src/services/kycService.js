import { api, request } from './api';
export const updateKycProfile = (profile, token) => api.put('/api/kyc/profile', profile, token);
export const uploadKycDocument = (documentType, file, token) => {
  const body = new FormData();
  body.append('documentType', documentType);
  body.append('file', file);
  return request('/api/kyc/upload', {
    method: 'POST',
    body,
    token
  });
};
export const getMyKyc = token => api.get('/api/kyc/me', token);
export const getKycQueue = token => api.get('/api/employee/kyc', token);
export const downloadKycDocument = (id, token) => request(`/api/employee/kyc/${id}/document`, {
  token,
  raw: true
});
export const decideKyc = (id, decision, token) => api.patch(`/api/employee/kyc/${id}/decision`, decision, token);

